You are a Principal Software Engineer.

We are implementing unit tests for the AGIL Workflow Orchestrator.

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

tests/application/agents/OnboardingAgentImpl.test.ts

Do NOT modify any existing source files.

==================================================
PURPOSE
==================================================

Verify the business behavior of OnboardingAgentImpl independently
from infrastructure and the rest of the workflow.

The tests must validate the agent contract and its business rules.

==================================================
DEPENDENCY ISOLATION
==================================================

Do NOT use:

- real database
- filesystem
- HTTP
- external APIs
- network
- real repositories

Use a small in-memory test double for the merchant repository.

The test double must expose:

findById(id: string): Promise<Merchant | null>

Do not modify MockMerchantRepository.ts.

==================================================
TEST SUBJECT
==================================================

Test:

OnboardingAgentImpl

using:

OnboardingAgentImpl

and:

OnboardingAgent

==================================================
REQUIRED TEST CASES
==================================================

Create tests for all of the following scenarios.

1. ACTIVE MERCHANT

Given an existing merchant with:

status = MerchantStatus.ACTIVE

When execute() is called

Then:

status === AgentStatus.SUCCESS

errors is empty

warnings is empty

agentId === "onboarding"

durationMs >= 0

==================================================

2. MERCHANT NOT FOUND

Given the repository returns null

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "ONBOARDING_MERCHANT_NOT_FOUND"

warnings is empty

==================================================

3. INACTIVE MERCHANT

Given an existing merchant with:

status = MerchantStatus.INACTIVE

When execute() is called

Then:

status === AgentStatus.FAILED

errors contains:

code = "ONBOARDING_MERCHANT_INACTIVE"

warnings is empty

==================================================

4. CORRECT MERCHANT ID

Verify that the agent asks the repository for:

context.merchant.id

The test must verify the repository was called with the
expected merchant identifier.

==================================================

5. RESULT TIMING

Verify:

startedAt is a Date

completedAt is a Date

durationMs >= 0

==================================================
TESTING PRINCIPLES
==================================================

Tests must:

- be deterministic
- be isolated
- not depend on execution order
- not use real infrastructure
- test observable behavior
- avoid testing private methods directly

Do not test implementation details.

==================================================
JEST
==================================================

Use the existing Jest configuration.

Use Jest mocks/spies only where they improve the test.

Do not introduce new testing libraries.

==================================================
TYPE SAFETY
==================================================

Strict TypeScript.

No any.

No unknown.

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

Then run:

npm test

==================================================
STOP
==================================================

Stop after creating:

tests/application/agents/OnboardingAgentImpl.test.ts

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