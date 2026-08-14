You are a Principal Software Engineer and Software Architect.

We are implementing unit tests for the Mock Technical Configuration
Repository of the AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Repository Pattern
- Dependency Inversion
- Strict TypeScript
- ES Modules
- Jest
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

tests/infrastructure/mocks/MockTechnicalConfigurationRepository.test.ts

Do NOT modify any existing production files.

Do NOT modify:

- src/domain/entities/TechnicalConfiguration.ts
- src/infrastructure/mocks/MockTechnicalConfigurationRepository.ts
- package.json
- package-lock.json
- jest.config.ts
- tsconfig.json

==================================================
PURPOSE
==================================================

Create focused unit tests for:

MockTechnicalConfigurationRepository

The tests must verify the observable behavior of the mock repository
without modifying its implementation.

The repository currently represents a fictional datasource and must:

1. Return a technical configuration for merchant-001.
2. Return null for an unknown merchant.
3. Return the exact expected fictional configuration.
4. Not perform any real I/O.

==================================================
REPOSITORY CONTRACT
==================================================

The repository exposes:

async findByMerchantId(
    merchantId: string
): Promise<TechnicalConfiguration | null>

The implementation currently returns a configuration only when:

merchantId === "merchant-001"

Expected configuration:

{
    merchantId: "merchant-001",
    paymentIntegrationEnabled: true,
    webhookEnabled: false,
    apiCredentialsConfigured: true
}

For any other merchant identifier:

return null

==================================================
TEST CASES
==================================================

Implement tests covering ALL of the following cases.

--------------------------------------------------
1. Known merchant
--------------------------------------------------

When findByMerchantId("merchant-001") is called:

- The result must not be null.
- The result must contain merchantId "merchant-001".
- paymentIntegrationEnabled must be true.
- webhookEnabled must be false.
- apiCredentialsConfigured must be true.

--------------------------------------------------
2. Unknown merchant
--------------------------------------------------

When findByMerchantId("merchant-999") is called:

- The result must be null.

--------------------------------------------------
3. Empty merchant identifier
--------------------------------------------------

When findByMerchantId("") is called:

- The result must be null.

Do not add validation to production code.

The test must only verify the current repository behavior.

--------------------------------------------------
4. Different unknown identifiers
--------------------------------------------------

Verify that arbitrary identifiers such as:

- "merchant-002"
- "unknown"
- "test-merchant"

all return null.

Use a parameterized test where appropriate.

--------------------------------------------------
5. Result structure
--------------------------------------------------

For merchant-001, verify that the returned object contains
ONLY the expected domain fields:

- merchantId
- paymentIntegrationEnabled
- webhookEnabled
- apiCredentialsConfigured

The test should verify the exact object structure using an appropriate
Jest assertion.

--------------------------------------------------
6. Repeated calls
--------------------------------------------------

Calling findByMerchantId("merchant-001") multiple times must return
valid configurations each time.

Verify that:

- both results contain the expected values;
- the repository remains deterministic.

Do NOT require object identity between calls.

==================================================
TESTING PRINCIPLES
==================================================

These are unit tests.

Do NOT:

- access a database;
- access the filesystem;
- access HTTP;
- access environment variables;
- use real external services;
- modify production code;
- modify the mock repository;
- mock the repository itself.

Instantiate the real:

MockTechnicalConfigurationRepository

The purpose is to test the repository implementation itself.

==================================================
IMPORTS
==================================================

Use type-safe imports.

Import:

MockTechnicalConfigurationRepository

and, when useful for type assertions:

TechnicalConfiguration

Do not import unrelated production components.

==================================================
TEST ORGANIZATION
==================================================

Organize tests clearly using:

describe()

and

it()

or

test()

Use descriptive test names that explain behavior rather than implementation
details.

Avoid unnecessary abstraction.

Do not create a generic testing framework.

==================================================
TYPE SAFETY
==================================================

Strict TypeScript.

Do NOT use:

- any
- unknown
- @ts-ignore
- @ts-expect-error

==================================================
PRODUCTION CODE
==================================================

Do NOT change the repository implementation even if you believe it could
be improved.

This prompt is exclusively about testing the existing behavior.

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

Then run:

npm test

Both commands must complete successfully.

The complete existing test suite must continue passing.

==================================================
STOP
==================================================

Stop after creating ONLY:

tests/infrastructure/mocks/MockTechnicalConfigurationRepository.test.ts

Do not create additional files.

Do not modify existing files.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

Tests added

Total tests executed

Test results

TypeScript validation

Issues found

Confirm explicitly that:

- no production files were modified;
- no repository implementation was changed;
- the tests use the real MockTechnicalConfigurationRepository;
- the complete test suite passes.