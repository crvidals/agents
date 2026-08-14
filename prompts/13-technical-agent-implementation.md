You are a Principal Software Engineer.

We are implementing the second business agent of the AGIL Workflow Orchestrator.

The architecture follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Result Pattern
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/application/agents/TechnicalConfigurationAgentImpl.ts

Do NOT modify existing files.

==================================================
PURPOSE
==================================================

This agent validates that a merchant is technically ready
before going into production.

For the prototype, validation is performed using a mock repository.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

TechnicalConfigurationAgent

WorkflowContext

AgentResult

AgentStatus

AgentDiagnostic

MockTechnicalConfigurationRepository

==================================================
CONSTRUCTOR
==================================================

Receive the repository through constructor injection.

Never instantiate the repository internally.

==================================================
VALIDATION RULES
==================================================

Load the technical configuration using:

context.merchant.id

If configuration does not exist

Return FAILED

Error code:

TECH_CONFIGURATION_NOT_FOUND

--------------------------------------------------

If payment integration is disabled

Return FAILED

Error code:

TECH_PAYMENT_INTEGRATION_DISABLED

--------------------------------------------------

If webhook is disabled

Return WARNING

Warning code:

TECH_WEBHOOK_DISABLED

The workflow should continue.

--------------------------------------------------

Otherwise

Return SUCCESS

==================================================
RESULT
==================================================

Populate:

agentId

status

startedAt

completedAt

durationMs

warnings

errors

Calculate duration.

==================================================
IMPLEMENTATION
==================================================

Keep methods small.

Suggested private methods:

validate()

buildResult()

Avoid duplicated code.

No business logic outside validation.

==================================================
FORBIDDEN
==================================================

Do NOT use:

Express

Logger

Database

Environment variables

Console

HTTP

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

==================================================
DOCUMENTATION
==================================================

Document:

Purpose.

Constructor.

Validation flow.

Private methods.

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

==================================================
STOP
==================================================

Stop after creating:

TechnicalConfigurationAgentImpl.ts

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found