You are a Staff Software Engineer and Software Architect.

We are implementing the Domain Layer of the AGIL Agent Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Contract First Development
- Dependency Inversion
- Strong typing
- Separation of concerns
- Result Pattern
- Domain independence

Technical stack:

- Node.js 24
- TypeScript 5.9
- ES Modules

==================================================
TASK
==================================================

Create ONLY:

src/domain/results/AgentResult.ts

Do not create any other file.

Do not modify any existing file.

Do not install dependencies.

Do not create tests.

Do not create agents.

Do not create the orchestrator.

Do not create services.

Do not create repositories.

Do not create controllers.

Do not create routes.

Do not create infrastructure.

==================================================
DOMAIN CONTEXT
==================================================

The AGIL workflow is composed of multiple specialized agents:

1. Onboarding Agent
2. Catalog Agent
3. Technical Configuration Agent
4. Testing Agent
5. Reporting Agent

Each agent evaluates a specific aspect of a merchant's onboarding process.

Every agent must return a standardized result.

The Workflow Orchestrator must be able to consume the result of any agent without knowing its internal implementation.

AgentResult is the domain-level result contract for a single agent execution.

==================================================
EXISTING CONTRACT
==================================================

The following domain enum already exists:

src/domain/enums/AgentStatus.ts

It contains exactly:

- SUCCESS
- WARNING
- FAILED

Import and reuse AgentStatus.

Do NOT redefine AgentStatus.

Do NOT create another status enum.

==================================================
REQUIREMENTS
==================================================

AgentResult must represent the complete outcome of one agent execution.

It must expose the following information:

1. agentId
2. status
3. startedAt
4. completedAt
5. durationMs
6. warnings
7. errors

==================================================
FIELD SEMANTICS
==================================================

agentId:

A stable identifier representing the agent that produced the result.

Examples:

- "onboarding"
- "technical-configuration"

The AgentResult must not depend on a concrete agent class.

Use a string identifier.

--------------------------------------------------

status:

The execution outcome of the agent.

Use:

AgentStatus

Do not use strings directly.

--------------------------------------------------

startedAt:

Timestamp indicating when the agent execution started.

Use a standard TypeScript/JavaScript Date.

--------------------------------------------------

completedAt:

Timestamp indicating when the agent execution completed.

Use a standard TypeScript/JavaScript Date.

--------------------------------------------------

durationMs:

Total execution duration in milliseconds.

Use a number.

The value must represent elapsed execution time.

Do not implement calculation logic in this model.

--------------------------------------------------

warnings:

Structured non-blocking issues identified during execution.

--------------------------------------------------

errors:

Structured blocking or execution issues identified during execution.

==================================================
DIAGNOSTIC STRUCTURE
==================================================

Warnings and errors must use a shared structured representation.

Each diagnostic must contain:

- code
- message

Example:

{
  code: "TECH-001",
  message: "Printer integration is not configured"
}

The code must be stable and machine-readable.

The message must be human-readable.

Do not couple diagnostics to:

- HTTP status codes
- Express
- database errors
- external SDK errors
- infrastructure exceptions
- framework-specific error classes

==================================================
IMMUTABILITY
==================================================

AgentResult represents a completed execution result.

It should therefore be immutable after creation where practical.

Use:

- readonly properties
- readonly collections

Do not expose mutable arrays.

Do not provide setters.

Do not use public mutable properties.

==================================================
TYPE SAFETY
==================================================

Use strict TypeScript typing.

Do not use:

- any
- implicit any
- unnecessary unknown
- type assertions without a strong reason
- mutable public state

Prefer explicit interfaces or types where appropriate.

Do not introduce unnecessary generics.

Do not use inheritance.

==================================================
ARCHITECTURAL CONSTRAINTS
==================================================

AgentResult belongs to the Domain Layer.

Therefore it must have:

- zero framework dependencies
- zero infrastructure dependencies
- zero HTTP dependencies
- zero database dependencies
- zero external API dependencies

The only allowed project dependency is the existing domain-level AgentStatus enum.

==================================================
BUSINESS LOGIC
==================================================

Do not implement business logic.

Do not calculate durationMs.

Do not validate timestamps.

Do not validate diagnostic codes.

Do not execute agents.

Do not handle exceptions.

Do not serialize the result.

Do not persist the result.

This file defines the domain result model only.

==================================================
DESIGN GUIDANCE
==================================================

Keep the design explicit and easy to understand.

Do not create factories.

Do not create builders.

Do not create base classes.

Do not introduce a Result<T> abstraction.

Do not introduce an Either type.

Do not add abstractions that are not required by this contract.

The goal is a clear domain contract that can be consumed by the orchestrator.

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

- what AgentResult represents
- what agentId represents
- what status represents
- what the timestamps represent
- what durationMs represents
- the difference between warnings and errors
- what a diagnostic code represents

Do not write comments that simply repeat property names.

==================================================
VALIDATION
==================================================

After implementation:

1. Verify the file exists.
2. Verify AgentStatus is imported from the existing domain enum.
3. Verify no other files were created.
4. Verify no unrelated files were modified.
5. Verify the model uses readonly properties.
6. Verify warnings and errors are typed structures.
7. Run TypeScript type checking.
8. Report any TypeScript errors.

Do not modify unrelated files to fix errors.

==================================================
STOP CONDITION
==================================================

Stop after completing:

src/domain/results/AgentResult.ts

Do not continue to WorkflowResult.

Do not create Merchant.

Do not create WorkflowContext.

Do not create Agent.

Do not create the orchestrator.

Do not create tests.

==================================================
FINAL REPORT
==================================================

After completing the task, report:

- files created
- files modified
- dependencies added
- TypeScript validation result
- any issues encountered

Keep the final report concise.