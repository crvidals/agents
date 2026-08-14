You are a Principal Software Engineer and Software Architect.

We are implementing the Domain Layer of the AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Interface Segregation Principle
- Dependency Inversion
- Contract First Development
- Composition over inheritance
- Result Pattern
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/domain/agents/contracts/OnboardingAgent.ts

Do not create any other file.

Do not modify existing files.

==================================================
DOMAIN CONTEXT
==================================================

The Onboarding Agent validates whether a merchant has completed
its initial onboarding process.

It is the first business agent executed by the Workflow Orchestrator.

Its responsibility is limited to validating onboarding readiness.

==================================================
RESPONSIBILITY
==================================================

Create a dedicated interface representing the Onboarding Agent.

It must extend the existing Agent interface.

Do not duplicate members already defined by Agent.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

Agent

Do not depend on:

WorkflowContext

AgentResult

Repositories

Infrastructure

Express

Logger

Database

==================================================
DESIGN CONSTRAINTS
==================================================

The interface must not declare any additional methods.

The generic execute() contract already exists in Agent.

This interface exists to model an explicit business capability.

Do NOT create:

Abstract classes

Factories

Builders

Helpers

Default implementations

==================================================
WHY THIS EXISTS
==================================================

Although the current implementation does not introduce new
operations, a dedicated interface allows future onboarding-specific
capabilities without modifying the generic Agent contract.

This follows the Interface Segregation Principle and keeps the
domain model explicit.

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

No inheritance other than extending Agent.

==================================================
DOCUMENTATION
==================================================

Document:

What the Onboarding Agent represents.

Why it extends Agent.

Why it intentionally declares no extra members.

==================================================
VALIDATION
==================================================

After implementation:

Verify Agent is imported.

Verify OnboardingAgent extends Agent.

Verify no methods are duplicated.

Verify no implementation exists.

Run TypeScript validation.

==================================================
STOP CONDITION
==================================================

Stop after creating OnboardingAgent.ts.

Do not create implementations.

Do not create mocks.

Do not create orchestrator.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found