# AGIL Workflow Orchestrator — Design Document

| Field | Value |
|-------|-------|
| Exercise | AGIL Agent Orchestration |
| Author | Cristian Vidal |
| Status | Prototype (2 of 5 agents implemented) |
| Stack | TypeScript 5.9, Node.js, Jest |

---

## 1. Problem

Between a merchant completing its initial configuration and reaching a stable order volume, AGIL runs several manual checks across commercial, technical and operations teams. These checks are slow, inconsistent and hard to audit.

This design models that process as an **orchestrated workflow of specialized business agents**. Each agent performs exactly one validation stage and reports a standardized result to a central **Workflow Orchestrator**.

## 2. Overall architecture

```
            ┌──────────────────────────────────────────────┐
            │                Workflow Orchestrator         │
            │  executes agents sequentially, collects      │
            │  results, applies the failure policy         │
            └──────┬──────────┬──────────┬──────────┬──────┘
                   ▼          ▼          ▼          ▼
              Onboarding  Catalog   Technical   Testing  Reporting
              Agent       Agent     Config      Agent    Agent
                                                       (final)
```

Layering follows **Clean Architecture**:

- **Domain** — contracts: `Agent`, `AgentResult`, `AgentStatus`, `WorkflowContext`, `Merchant`, repository interfaces.
- **Application** — orchestration and business agents (`WorkflowOrchestrator`, `OnboardingAgentImpl`, `TechnicalConfigurationAgentImpl`, `WorkflowContextFactory`).
- **Infrastructure** — mock repositories (`MockMerchantRepository`, `MockTechnicalConfigurationRepository`).
- **Composition Root** — `src/demo/runWorkflow.ts` wires every dependency; `src/demo/index.ts` is the executable entrypoint.

Dependency direction points inward: **domain ← application ← infrastructure**. The application layer depends on abstractions, never on concrete infrastructure.

## 3. The five agents and their responsibilities

| Agent | Responsibility | Tools / data sources |
|-------|----------------|----------------------|
| **Onboarding** | Merchant identity, status and required onboarding info complete | Merchant / CRM source |
| **Catalog** | Menu quality: products, prices, availability, categories | Catalog service |
| **Technical Configuration** | Payment integration, webhooks, API credentials | Integration registry / POS |
| **Testing** | Simulated end-to-end order through the integrations | Order simulator |
| **Reporting** | Aggregates prior results, status summary, recommendations | Previous agent results |

Agents are separated by **business responsibility** (Single Responsibility Principle): each stage has a different owner, a different data source and a different rate of change. A change to catalog rules never touches technical configuration logic.

**Prototype scope:** only **Onboarding** and **Technical Configuration** are implemented. Catalog, Testing and Reporting are designed but not implemented.

## 4. Orchestration and result handling

Each agent exposes the same contract:

```
execute(context: WorkflowContext): Promise<AgentResult>
```

`WorkflowContext` carries the merchant and the execution identity; `AgentResult` carries `status`, diagnostics (`errors`/`warnings`) and timing. The Orchestrator knows nothing about agent internals — it depends only on the `Agent` contract.

| Status | Meaning | Orchestrator action |
|--------|---------|---------------------|
| `SUCCESS` | No issues | Continue |
| `WARNING` | Non-blocking issue | Continue |
| `FAILED` | Blocking failure | **Stop immediately**, return current result |

- **On failure** the Orchestrator short-circuits: later agents are skipped, the workflow reports `FAILED` and every executed result is preserved for diagnosis.
- **On warning** execution continues because a disabled webhook, for example, should not block a merchant that is otherwise ready; the final workflow status degrades to `WARNING`.
- **Results accumulate** in a `WorkflowResult` that keeps the aggregate status plus the ordered per-agent results, so the caller can distinguish overall outcome from each stage.

This keeps business validation failures as **expected outcomes (result values), not exceptions** (Result Pattern), while truly unexpected system errors are handled separately by the caller.

## 5. Dependency injection, contracts and mocks

- The Orchestrator receives agents via **constructor injection** and never instantiates them.
- Agents receive their repositories via constructor injection and never instantiate them.
- Agents depend on **repository interfaces** (`MerchantRepository`, `TechnicalConfigurationRepository`) defined in the domain, so the datasource is swappable.

In the prototype, the datasources are **mock repositories** returning fixed fictional data (`merchant-001`, webhook disabled). This isolates orchestration logic from infrastructure, makes the demo deterministic, and proves the seam where a real repository can be dropped in later.

## 6. Evidence from the prototype

- `OnboardingAgentImpl` — validates merchant existence and `ACTIVE` status; returns `FAILED`/`SUCCESS` with codes like `ONBOARDING_MERCHANT_NOT_FOUND`.
- `TechnicalConfigurationAgentImpl` — validates payment integration, API credentials (blocking) and webhook (non-blocking `TECH_WEBHOOK_DISABLED` → `WARNING`).
- `WorkflowOrchestrator` — sequential execution, short-circuit on `FAILED`, aggregate status derivation.
- `WorkflowContextFactory` — centralizes `WorkflowContext` creation (`crypto.randomUUID()`).
- Mock repositories — deterministic fake data behind the repository interfaces.
- 54 Jest tests cover both agents, the orchestrator, the factory, both repositories and an end-to-end integration test; the demo prints a `WARNING` workflow (webhook disabled).

## 7. Evolution path

- **Real APIs:** replace each mock repository with an adapter implementing the same domain interface; agents, orchestrator and tests stay unchanged.
- **Event-driven / async:** the sequential Orchestrator could emit domain events per agent result; independent agents (Catalog, Testing) could run in parallel, and failures could trigger retries or compensating actions via a queue. Results could persist to a database for history and dashboards.
- **Observability:** a `Logger` abstraction and tracing can be added without touching agent or orchestration code.

## 8. Trade-offs

- **Sequential vs parallel:** sequential is simpler and matches stage dependencies; parallelism is a future optimization once stage independence is proven.
- **Single repository vs microservices:** a modular monolith keeps the challenge focused on orchestration; services are a deployment decision, not an architecture blocker.
- **Mocks vs real integrations:** mocks maximize determinism and testability now; the repository seams make the migration low-risk.