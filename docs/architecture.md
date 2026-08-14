# AGIL Agent Orchestration Architecture
### Technical Design Proposal

| Field | Value |
|-------|-------|
| Challenge | AGIL Agent Orchestration |
| Author | Cristian Vidal |
| Version | 1.0 |
| Status | Prototype |
| Language | TypeScript |
| Framework | Express.js |

---

# 1. Overview

AGIL currently relies on multiple manual validation steps before a newly onboarded merchant reaches a stable operational state. These activities are performed by different teams and require checking business information, technical integrations, menu quality and operational readiness.

This proposal models that process as an orchestrated workflow composed of autonomous business agents. Each agent is responsible for a single stage of the onboarding lifecycle and reports its result back to a central Workflow Orchestrator.

The objective of this prototype is not to implement the complete production solution, but to demonstrate an extensible architecture capable of coordinating specialized agents while keeping responsibilities isolated and the workflow easy to evolve.

Only the **Onboarding Agent** and the **Technical Configuration Agent** are implemented in this prototype. The remaining agents are described as part of the overall architecture to demonstrate how the solution scales.

---

# 2. Objectives

## Functional Objectives

- Automate merchant validation tasks.
- Execute business validations in a predefined order.
- Stop the workflow when a critical validation fails.
- Produce a structured execution result.
- Allow new agents to be added without modifying the orchestration logic.

## Non-Functional Objectives

- High maintainability.
- Low coupling.
- High cohesion.
- Extensible architecture.
- Strong typing.
- Testability.
- Clear separation of responsibilities.

---

# 3. High-Level Architecture

```mermaid
flowchart LR

Client --> API

API --> Orchestrator

Orchestrator --> Onboarding

Orchestrator --> Catalog

Orchestrator --> Technical

Orchestrator --> Testing

Orchestrator --> Reporting

Onboarding --> Context

Catalog --> Context

Technical --> Context

Testing --> Context

Reporting --> Context
```

The Workflow Orchestrator coordinates the execution order while each agent remains independent and focused on a single business capability.

Agents never communicate directly with each other.

All communication happens through a shared Workflow Context managed by the Orchestrator.

---

# 4. Workflow

```mermaid
flowchart TD

A[Start Workflow]

A --> B[Create Workflow Context]

B --> C[Onboarding Agent]

C -->|SUCCESS| D[Technical Configuration]

C -->|FAILED| G[Finish]

D -->|SUCCESS| E[Workflow Completed]

D -->|WARNING| F[Workflow Completed With Warnings]

D -->|FAILED| G

E --> H[Return Result]

F --> H

G --> H
```

The Orchestrator controls the execution flow.

Each agent receives the current Workflow Context, executes its validations, updates the context and returns an Agent Result.

---

# 5. Components

## Workflow Orchestrator

### Responsibilities

- Coordinate workflow execution.
- Execute agents sequentially.
- Share the Workflow Context.
- Collect execution results.
- Stop execution on critical failures.
- Generate the final workflow result.

The Orchestrator contains no business rules.

---

## Onboarding Agent

Responsible for validating that a merchant has completed the minimum business configuration required to begin operating.

Example validations:

- Merchant is active.
- Bank account configured.
- Business address configured.
- Responsible owner assigned.

---

## Catalog Agent

Responsible for validating the quality and completeness of the merchant menu.

Example validations:

- Empty categories.
- Missing images.
- Duplicate products.
- Missing prices.

This agent is described but not implemented in the prototype.

---

## Technical Configuration Agent

Responsible for validating operational integrations.

Example validations:

- Payment Gateway.
- POS Integration.
- Webhook configuration.
- Printer configuration.

---

## Testing Agent

Responsible for executing an end-to-end simulated order.

Example validations:

- Order creation.
- Payment processing.
- Kitchen notification.
- Delivery generation.

This agent is described but not implemented.

---

## Reporting Agent

Responsible for generating the final workflow report summarizing the execution of every previous agent.

This agent is described but not implemented.

---

# 6. Workflow Context

The Workflow Context is the single object shared across the workflow.

It contains the current merchant information, execution metadata and every agent result.

Using a shared context allows agents to remain completely independent while avoiding direct communication between them.

```mermaid
flowchart LR

Merchant --> Context

Context --> Onboarding

Onboarding --> Context

Context --> Technical

Technical --> Context

Context --> Result
```

---

# 7. Error Handling Strategy

Every agent returns a standardized result.

| Status | Description | Workflow Action |
|---------|-------------|----------------|
| SUCCESS | Validation completed successfully | Continue |
| WARNING | Non-critical issue detected | Continue |
| FAILED | Critical validation failed | Stop workflow |

Business validation failures are treated as expected outcomes rather than exceptions.

Unexpected system errors are handled separately and logged by the Orchestrator.

---

# 8. Design Decisions

## Single Responsibility

Each agent performs one business capability only.

---

## Dependency Inversion

The Orchestrator depends on the Agent interface instead of concrete implementations.

This allows new agents to be introduced without modifying orchestration logic.

---

## Shared Workflow Context

Agents exchange information through a shared context rather than calling each other directly.

This significantly reduces coupling.

---

## Mock Data

The prototype intentionally uses mock repositories instead of real APIs.

This keeps the challenge focused on architecture rather than infrastructure integration.

---

## Sequential Orchestration

Agents execute sequentially because every stage depends on the successful completion of the previous one.

Future versions could execute independent validations in parallel.

---

# 9. Scalability

The architecture allows additional agents to be incorporated by implementing the common Agent interface.

No changes are required in existing agents.

Future production improvements may include:

- Event-driven execution.
- Message queues.
- Distributed workers.
- Parallel execution.
- Observability.
- Retry policies.
- Persistent workflow history.

---

# 10. Technologies

| Technology | Reason |
|------------|--------|
| TypeScript | Strong typing and explicit contracts between components. |
| Node.js | Efficient execution for I/O-oriented workflows. |
| Express.js | Lightweight HTTP entry point with minimal overhead. |
| Jest | Unit testing for tools, agents and orchestrator. |
| Chalk | Readable console output during workflow execution. |
| ESLint | Code quality and consistency. |
| Prettier | Uniform formatting across the project. |

---

# 11. Future Improvements

This prototype intentionally focuses on orchestration rather than infrastructure.

A production-ready implementation could include:

- Database persistence.
- Authentication.
- External integrations.
- Queue-based execution.
- Monitoring and tracing.
- LLM-powered validation agents.
- Dashboard for workflow visualization.

---

# 12. Conclusion

The proposed architecture separates orchestration from business logic by modeling each validation stage as an autonomous business agent coordinated through a central Workflow Orchestrator.

This design prioritizes maintainability, extensibility and testability while remaining simple enough for the scope of the challenge.

Although only two agents are implemented, the architecture is prepared to support the complete workflow without requiring structural changes.