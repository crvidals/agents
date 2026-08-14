# Architecture Decision Records (ADR)

This document records the key architectural decisions made during the implementation of the AGIL Agent Orchestration challenge.

The goal is to document **why** certain technologies, patterns and architectural approaches were chosen, making the project easier to understand and evolve.

---

# ADR-001 — Single Repository

## Status

Accepted

## Context

The challenge requires implementing a prototype composed of multiple agents orchestrated by a central component.

Although the final production architecture could evolve into independent services, the challenge focuses on demonstrating the orchestration logic rather than deployment strategies.

## Decision

The prototype is implemented as a **single repository** organized using a modular architecture.

Each agent is implemented as an independent module while sharing common contracts and infrastructure.

## Alternatives Considered

- Multiple repositories (one per agent)
- Microservices
- Monorepo with multiple deployable applications

## Consequences

### Advantages

- Lower complexity.
- Easier navigation.
- Shared domain model.
- Faster development.
- Easier testing.

### Disadvantages

- Agents cannot be deployed independently.
- Scaling individual agents is not possible.

For the scope of this challenge, these trade-offs are acceptable.

---

# ADR-002 — TypeScript

## Status

Accepted

## Context

The workflow is composed of multiple collaborating components that exchange structured information.

Maintaining explicit contracts between those components is critical.

## Decision

Use TypeScript as the primary language.

## Alternatives Considered

- JavaScript
- Python
- PHP

## Rationale

TypeScript provides:

- Static typing.
- Better IDE support.
- Safer refactoring.
- Explicit contracts.
- Better maintainability.

---

# ADR-003 — Express.js

## Status

Accepted

## Context

The application only requires a lightweight HTTP entry point to trigger workflow execution.

## Decision

Use Express.js.

## Alternatives Considered

- NestJS
- Fastify
- Koa

## Rationale

Express offers:

- Minimal setup.
- Mature ecosystem.
- Excellent readability.
- No unnecessary abstraction.

NestJS was intentionally avoided because dependency injection, decorators and modules introduce additional complexity that is unnecessary for a prototype of this size.

---

# ADR-004 — Orchestrator Pattern

## Status

Accepted

## Context

Multiple business agents must execute in a predefined sequence.

## Decision

Introduce a dedicated Workflow Orchestrator.

## Alternatives Considered

- Agents calling each other directly.
- Chain of Responsibility.
- Event-driven execution.

## Rationale

The Orchestrator centralizes execution flow while keeping agents independent.

Each agent remains responsible only for its own business capability.

---

# ADR-005 — Shared Workflow Context

## Status

Accepted

## Context

Agents need access to execution state without becoming coupled to one another.

## Decision

Introduce a shared Workflow Context passed between agents.

## Alternatives Considered

- Global state.
- Agents invoking each other.
- Shared singleton.

## Consequences

Agents remain completely independent.

The Workflow Context becomes the single source of truth during execution.

---

# ADR-006 — Business Agents Instead of AI Agents

## Status

Accepted

## Context

The challenge refers to "agents" but does not require the use of Large Language Models or AI frameworks.

## Decision

Model agents as autonomous business components instead of LLM-powered agents.

## Rationale

The objective of the challenge is to demonstrate orchestration and software architecture.

This design remains compatible with future AI integrations while avoiding unnecessary complexity.

---

# ADR-007 — Mock Repositories

## Status

Accepted

## Context

The challenge explicitly allows simulated data instead of real integrations.

## Decision

Use mock repositories to simulate external systems.

## Alternatives Considered

- Public APIs.
- Local database.
- Fake REST services.

## Rationale

Mock repositories isolate the orchestration logic from infrastructure concerns and make the prototype deterministic, reproducible and easier to test.

---

# ADR-008 — Sequential Execution

## Status

Accepted

## Context

Each validation stage depends on the successful completion of previous business validations.

## Decision

Execute agents sequentially.

## Future Evolution

Independent agents could eventually execute in parallel once business dependencies are identified.

---

# ADR-009 — Result Pattern

## Status

Accepted

## Context

Business validation failures are expected outcomes rather than exceptional situations.

## Decision

Every agent returns a standardized AgentResult.

Possible statuses:

- SUCCESS
- WARNING
- FAILED

## Rationale

Avoid using exceptions for business logic.

The Orchestrator decides how to continue based on the returned status.

---

# ADR-010 — Logging Abstraction

## Status

Accepted

## Context

Application components should not depend directly on console output.

## Decision

Introduce a Logger interface.

The first implementation will be ConsoleLogger.

Future implementations may include:

- CloudWatch
- Datadog
- ELK
- OpenTelemetry

No component outside the logging layer will require modifications.

---

# Summary

The architectural decisions documented above prioritize:

- Simplicity.
- Extensibility.
- Testability.
- Maintainability.

The resulting architecture intentionally avoids premature optimization while remaining ready for future production evolution.