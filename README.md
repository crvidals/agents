# AGIL Workflow Orchestrator

A TypeScript prototype that automates merchant validation through an orchestrated workflow of specialized business agents.

AGIL currently relies on manual validation steps performed by commercial teams between a merchant completing its initial configuration and reaching a stable order volume. This project models that process as a **workflow of autonomous business agents** coordinated by a central **Workflow Orchestrator**, so every validation stage is isolated, standardized and easy to extend.

> **Scope:** this is a prototype demonstrating orchestration and architecture. Two agents are implemented; the remaining three are designed but not implemented (see [Architecture](#architecture)).

---

## Architecture

The system follows **Clean Architecture**, with dependencies pointing inward:

```
              ┌─────────────────────────────────────────────┐
              │             Workflow Orchestrator          │
              │  executes agents sequentially, collects    │
              │  results and applies the failure policy    │
              └────┬─────────┬─────────┬─────────┬─────────┘
                   ▼         ▼         ▼         ▼
             Onboarding  Catalog  Technical  Testing  Reporting
              Agent     Agent     Config     Agent    Agent
                                       Agent
```

### Layers

| Layer | Responsibility | Key files |
|-------|---------------|-----------|
| **Domain** | Contracts and entities, free of infrastructure | `src/domain/` |
| **Application** | Orchestration and business agents | `src/application/` |
| **Infrastructure** | Mock repositories simulating data sources | `src/infrastructure/mocks/` |
| **Demo** | Composition root and executable entrypoint | `src/demo/` |

### The five agents

| Agent | Responsibility | Status |
|-------|---------------|--------|
| **Onboarding** | Validates merchant identity, status and required onboarding information | ✅ Implemented |
| **Catalog** | Reviews menu quality: products, prices, availability, categories | 🧩 Designed |
| **Technical Configuration** | Verifies payment integration, webhooks and API credentials | ✅ Implemented |
| **Testing** | Executes a simulated end-to-end order | 🧩 Designed |
| **Reporting** | Aggregates results and generates a status summary | 🧩 Designed |

### Result handling

Every agent implements the same contract:

```ts
execute(context: WorkflowContext): Promise<AgentResult>
```

| Status | Meaning | Orchestrator action |
|--------|---------|---------------------|
| `SUCCESS` | No issues | Continue |
| `WARNING` | Non-blocking issue | Continue |
| `FAILED` | Blocking failure | **Stop immediately** |

Business validation failures are **expected outcomes** represented as result values, not exceptions.

---

## Project structure

```
src/
├── application/
│   ├── agents/          # OnboardingAgentImpl, TechnicalConfigurationAgentImpl
│   ├── factories/       # WorkflowContextFactory
│   └── orchestrator/    # WorkflowOrchestrator
├── domain/
│   ├── agents/contracts # Agent capability contracts
│   ├── entities/        # Merchant, TechnicalConfiguration, WorkflowContext
│   ├── enums/           # AgentStatus
│   ├── interfaces/      # Agent, MerchantRepository, TechnicalConfigurationRepository
│   └── results/         # AgentResult, WorkflowResult
├── infrastructure/
│   └── mocks/           # MockMerchantRepository, MockTechnicalConfigurationRepository
└── demo/                # runWorkflow.ts (composition root), index.ts (entrypoint)

tests/
├── application/         # Unit tests: agents, orchestrator, factory
├── infrastructure/      # Unit tests: mock repositories
└── integration/         # End-to-end workflow test

docs/
├── architecture.md      # Final design document
└── decisions.md         # Architecture Decision Records
```

---

## Getting started

### Prerequisites

- **Node.js ≥ 24**
- **npm**

### Install

```bash
npm install
```

### Run the demo

Executes the complete workflow with the mock repositories:

```bash
npm run demo
```

The demo prints a `WorkflowResult`. With the current mock data the workflow finishes with **`WARNING`** because the merchant's webhook is intentionally disabled (`TECH_WEBHOOK_DISABLED`); the disabled webhook is a non-blocking warning, so the workflow continues.

### Run the checks

```bash
npm run check        # typecheck + lint + tests
npm test             # tests only
npm run typecheck    # TypeScript validation only
```

All commands produce a passing result:

```
Test Suites: 7 passed, 7 total
Tests:       54 passed, 54 total
```

---

## Test suite

54 tests across 7 suites:

| Suite | Coverage |
|-------|----------|
| `OnboardingAgentImpl` | ACTIVE/INACTIVE/not-found merchants, repository lookup, timing |
| `TechnicalConfigurationAgentImpl` | valid config, webhook disabled, payment disabled, credentials missing, multiple blocking errors, not found, identity |
| `WorkflowOrchestrator` | empty list, single/multiple agents, sequential order, warning continuation, failure short-circuit, context propagation, workflow ID |
| `WorkflowContextFactory` | context creation, UUID v4, uniqueness, merchant immutability |
| Mock repositories | known/unknown/empty identifiers, exact structure, determinism |
| Integration | complete workflow with real components (no `jest.mock()`) |

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run demo` | Run the workflow demo (`src/demo/index.ts`) |
| `npm run dev` | Watch mode for the Express API entrypoint |
| `npm run build` | Compile with `tsc` to `dist/` |
| `npm run start` | Run the compiled API entrypoint |
| `npm test` | Run Jest tests |
| `npm run typecheck` | Run TypeScript validation without emitting |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run check` | typecheck + lint + tests |
| `npm run clean` | Remove the `dist/` directory |

---

## Design decisions

- **Clean Architecture + dependency inversion** — the application layer depends on domain contracts (`Agent`, `MerchantRepository`, `TechnicalConfigurationRepository`), never on concrete infrastructure.
- **Sequential orchestration** — agents execute in order because each stage depends on the previous one; independent stages could later run in parallel.
- **Mock repositories** — the prototype uses deterministic fake data behind repository interfaces, keeping the demo isolated from real integrations while defining the seam where real adapters can be added.
- **Result Pattern** — agents report standardized `SUCCESS` / `WARNING` / `FAILED` results instead of throwing for expected business outcomes.

See `docs/architecture.md` for the full design rationale and `docs/decisions.md` for the Architecture Decision Records.

---

## Tech stack

TypeScript 5.9 · Node.js ≥ 24 · Jest + ts-jest · tsx · Express 5 · ESLint · Prettier

---

## Author

[Cristian Vidal](https://github.com/crvidals) — MIT License