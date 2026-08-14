You are a Principal Software Engineer.

We are implementing unit tests for the Technical Configuration Agent
of the AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Result Pattern
- Jest
- TypeScript 5.9
- ES Modules

==================================================
TASK
==================================================

Create ONLY:

tests/application/agents/TechnicalConfigurationAgentImpl.test.ts

Do NOT modify any production source files.

Do NOT modify:

- src/application
- src/domain
- src/infrastructure

Use the existing Jest configuration and testing dependencies.

==================================================
PURPOSE
==================================================

Verify the business behavior of:

TechnicalConfigurationAgentImpl

independently from infrastructure and the rest of the workflow.

The tests must validate observable business behavior rather than
private implementation details.

==================================================
DEPENDENCY ISOLATION
==================================================

Do NOT use:

- database
- filesystem
- HTTP
- external APIs
- network
- MockTechnicalConfigurationRepository

Use a small in-memory test double for the technical configuration
repository.

The test double must expose:

findByMerchantId(
    merchantId: string
): Promise<TechnicalConfiguration | null>

The test double must record the merchant IDs requested so that
the repository lookup can be verified.

==================================================
TEST SUBJECT
==================================================

Test:

TechnicalConfigurationAgentImpl

against the existing:

TechnicalConfigurationAgent

contract.

==================================================
CONTEXT
==================================================

Create a minimal WorkflowContext containing:

workflowId

merchant

startedAt

The merchant must contain the minimum valid Merchant fields.

Use:

merchant.id = "merchant-001"

==================================================
REQUIRED TEST CASES
==================================================

1. VALID CONFIGURATION WITH WEBHOOK ENABLED

Given:

paymentIntegrationEnabled = true
webhookEnabled = true
apiCredentialsConfigured = true

When execute() is called

Then:

status === AgentStatus.SUCCESS

errors is empty

warnings is empty

agentId === "technical-configuration"

durationMs >= 0

==================================================
2. WEBHOOK DISABLED

Given:

paymentIntegrationEnabled = true
webhookEnabled = false
apiCredentialsConfigured = true

When execute() is called

Then:

status === AgentStatus.WARNING

errors is empty

warnings contains:

code = "TECH_WEBHOOK_DISABLED"

The workflow must NOT fail because of the disabled webhook.

==================================================
3. PAYMENT INTEGRATION DISABLED

Given:

paymentIntegrationEnabled = false
webhookEnabled = true
apiCredentialsConfigured = true

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "TECH_PAYMENT_INTEGRATION_DISABLED"

==================================================
4. API CREDENTIALS MISSING

Given:

paymentIntegrationEnabled = true
webhookEnabled = true
apiCredentialsConfigured = false

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "TECH_API_CREDENTIALS_MISSING"

==================================================
5. PAYMENT INTEGRATION DISABLED AND API CREDENTIALS MISSING

Given:

paymentIntegrationEnabled = false
webhookEnabled = true
apiCredentialsConfigured = false

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "TECH_PAYMENT_INTEGRATION_DISABLED"

errors also contains:

code = "TECH_API_CREDENTIALS_MISSING"

Both blocking errors must be preserved.

==================================================
6. CONFIGURATION NOT FOUND

Given the repository returns null

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "TECH_CONFIGURATION_NOT_FOUND"

warnings is empty

==================================================
7. CORRECT MERCHANT ID

Verify that the agent asks the repository for:

context.merchant.id

The test must verify that findByMerchantId()
was called with:

"merchant-001"

==================================================
8. RESULT TIMING

Verify:

startedAt is a Date

completedAt is a Date

durationMs >= 0

==================================================
9. AGENT IDENTITY

Verify:

id === "technical-configuration"

name === "Technical Configuration Agent"

==================================================
TESTING PRINCIPLES
==================================================

Tests must:

- be deterministic
- be isolated
- not depend on test execution order
- test observable behavior
- avoid testing private methods directly
- avoid testing implementation details
- use explicit domain values
- clearly communicate the business rule being tested

Do not use snapshot tests.

Do not introduce unnecessary abstractions.

Do not introduce new testing libraries.

==================================================
TYPE SAFETY
==================================================

Strict TypeScript.

No any.

No unknown.

Use existing domain types.

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

Then:

npm test

All tests must pass.

==================================================
STOP
==================================================

Stop after creating:

tests/application/agents/TechnicalConfigurationAgentImpl.test.ts

Do not create tests for:

- WorkflowOrchestrator
- WorkflowContextFactory
- OnboardingAgent
- Demo
- repositories

Those will be handled separately.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

Tests executed

Test results

TypeScript validation

Issues found
