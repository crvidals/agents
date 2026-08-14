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
├── interfaces/
│   └── http/            # Express app, chat router and controller
├── main/                # api.ts (web server entrypoint)
└── demo/                # runWorkflow.ts (composition root), index.ts (entrypoint)

public/
└── index.html           # AI Agent Playground web UI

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

### Web playground (HTTP interface)

Starts an Express server that serves the **AI Agent Playground** web UI and exposes the `POST /api/chat` endpoint. The interface lets you run each existing business agent from the browser:

```bash
npm run dev          # or: npm run build && npm run start
```

Then open **http://localhost:3000**.

> **No environment variables are required** for this prototype: the business agents do not use API keys or credentials. If you later connect an external AI provider, put its keys in a `.env` file and read them server-side only — never in the browser.

#### Using the endpoint

```http
POST /api/chat
Content-Type: application/json
```

```json
{
  "message": "merchant-001",
  "agent": "agent1"
}
```

| Field | Value | Default |
|-------|-------|---------|
| `message` | Merchant identifier to evaluate (required, string) | — |
| `agent` | `agent1` (Onboarding) or `agent2` (Technical Configuration) | `agent1` |

The `message` is used as the merchant identifier to evaluate, so unknown ids demonstrate the agents' failure paths (e.g. `merchant-999`).

#### Testing the agents

**Option A — Web interface** (`public/index.html`, served automatically):

Open http://localhost:3000, pick an agent with the selector and type a merchant id below.

**Option B — curl** (no browser needed):

```bash
# Agent 1 (Onboarding) — existing and active merchant
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"merchant-001","agent":"agent1"}'

# Agent 2 (Technical Configuration) — existing merchant, webhook disabled
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"merchant-001","agent":"agent2"}'

# Failure path — unknown merchant
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"merchant-999","agent":"agent1"}'
```

#### Example messages to try

| Message | Agent | Result |
|---------|-------|--------|
| `merchant-001` | Agent 1 | `SUCCESS` — merchant exists and is active |
| `merchant-001` | Agent 2 | `WARNING` — webhook disabled |
| `merchant-999` | Agent 1 | `FAILED` — `ONBOARDING_MERCHANT_NOT_FOUND` |
| `merchant-999` | Agent 2 | `FAILED` — `TECH_CONFIGURATION_NOT_FOUND` |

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
| `npm run dev` | Start the web playground server in watch mode (`src/main/api.ts`) |
| `npm run build` | Compile with `tsc` to `dist/` |
| `npm run start` | Run the compiled web playground server |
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