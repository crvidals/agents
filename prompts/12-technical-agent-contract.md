You are a Principal Software Engineer.

We are implementing the second business contract of the AGIL Workflow.

Architecture:

- Clean Architecture
- SOLID
- Interface Segregation
- Dependency Inversion
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/domain/agents/contracts/TechnicalConfigurationAgent.ts

Do NOT modify existing files.

==================================================
PURPOSE
==================================================

Represents the Technical Configuration Agent.

Its responsibility is validating that the merchant technical setup
is ready before production.

Examples include:

- POS integration enabled
- Payment integration active
- Webhook configured
- API credentials present

This interface represents only the business capability.

==================================================
IMPLEMENTATION
==================================================

Extend:

Agent

Do not declare additional methods.

The inherited execute() contract is sufficient.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

Agent

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

==================================================
DOCUMENTATION
==================================================

Explain:

Purpose of this specialized interface.

Why it extends Agent.

Why no additional methods exist yet.

==================================================
FORBIDDEN
==================================================

No implementation.

No repositories.

No mocks.

No infrastructure.

==================================================
VALIDATION
==================================================

Run TypeScript validation.

==================================================
STOP
==================================================

Stop after creating:

TechnicalConfigurationAgent.ts

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found