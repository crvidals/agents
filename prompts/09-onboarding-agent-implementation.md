You are a Principal Software Engineer.

We are implementing the first business agent of the AGIL Workflow Orchestrator.

Architecture:

- Clean Architecture
- SOLID
- Dependency Injection
- Result Pattern
- Contract First Development
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/application/agents/OnboardingAgentImpl.ts

Do not modify any existing files.

==================================================
PURPOSE
==================================================

Implement the Onboarding Agent.

It validates whether a merchant is ready to continue through the workflow.

This implementation must depend ONLY on domain contracts and the mock repository.

==================================================
DEPENDENCIES
==================================================

Use ONLY:

OnboardingAgent

WorkflowContext

AgentResult

AgentStatus

MerchantStatus

MockMerchantRepository

==================================================
CONSTRUCTOR
==================================================

Receive the repository through constructor injection.

Example:

constructor(
    repository: MockMerchantRepository
)

No singleton.

No service locator.

No static dependencies.

==================================================
BUSINESS RULES
==================================================

Load the merchant using:

context.merchant.id

If merchant does not exist:

FAILED

error code

ONBOARDING_MERCHANT_NOT_FOUND

If merchant status is not ACTIVE:

FAILED

error code

ONBOARDING_MERCHANT_INACTIVE

If merchant has:

name

legalName

createdAt

status ACTIVE

Return:

SUCCESS

==================================================
AGENT RESULT
==================================================

Populate:

agentId

status

startedAt

completedAt

durationMs

warnings

errors

Duration must be calculated.

No fake values.

==================================================
IMPLEMENTATION
==================================================

Keep methods small.

Extract private helper methods whenever appropriate.

No duplicated code.

No business logic outside the agent.

==================================================
FORBIDDEN
==================================================

Do not use:

Express

console.log

HTTP

Axios

fetch

Database

Environment variables

Node APIs

==================================================
DOCUMENTATION
==================================================

Use TSDoc.

Explain:

Purpose of the agent.

Validation flow.

Why constructor injection is used.

==================================================
VALIDATION
==================================================

Run TypeScript validation.

==================================================
STOP
==================================================

Stop after creating OnboardingAgentImpl.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found