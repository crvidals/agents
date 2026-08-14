You are a Principal Software Engineer.

We are implementing the executable demo for the AGIL Workflow prototype.

The goal is to demonstrate the complete workflow execution using
mock repositories.

The project follows:

- Clean Architecture
- Dependency Injection
- Composition Root
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/demo/runWorkflow.ts

Do NOT modify existing files.

==================================================
PURPOSE
==================================================

This file is the Composition Root of the prototype.

Its responsibility is wiring together all dependencies.

It contains NO business logic.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

MockMerchantRepository

MockTechnicalConfigurationRepository

WorkflowContextFactory

WorkflowOrchestrator

OnboardingAgentImpl

TechnicalConfigurationAgentImpl

==================================================
FLOW
==================================================

1

Instantiate both repositories.

--------------------------------------------------

2

Load merchant:

merchant-001

--------------------------------------------------

3

If merchant is null

Throw Error

Merchant not found

--------------------------------------------------

4

Create WorkflowContext using:

WorkflowContextFactory

--------------------------------------------------

5

Instantiate:

OnboardingAgentImpl

TechnicalConfigurationAgentImpl

Inject repositories.

--------------------------------------------------

6

Instantiate

WorkflowOrchestrator

Provide both agents.

--------------------------------------------------

7

Execute

await orchestrator.execute(context)

--------------------------------------------------

8

Print the final WorkflowResult

Use:

console.dir(result, { depth: null })

==================================================
FORBIDDEN
==================================================

No Express.

No HTTP.

No API.

No Logger.

No Database.

==================================================
IMPORTANT
==================================================

This is the Composition Root.

Dependency Injection belongs here.

No business decisions.

==================================================
VALIDATION
==================================================

Run

npm run typecheck

==================================================
STOP
==================================================

Stop after creating:

src/demo/runWorkflow.ts

==================================================
FINAL REPORT
==================================================

Report

Files created

Files modified

TypeScript validation

Issues found