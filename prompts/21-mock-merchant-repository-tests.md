@'
You are a Principal Software Engineer and Software Architect.

We are implementing unit tests for the Mock Merchant Repository
of the AGIL Workflow Orchestrator.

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

tests/infrastructure/mocks/MockMerchantRepository.test.ts

Do NOT modify any existing production files.

Do NOT modify:

- src/domain/entities/Merchant.ts
- src/infrastructure/mocks/MockMerchantRepository.ts
- package.json
- package-lock.json
- jest.config.ts
- tsconfig.json

==================================================
PURPOSE
==================================================

Create focused unit tests for:

MockMerchantRepository

The tests must verify the observable behavior of the existing mock
repository without modifying its implementation.

The repository currently represents a fictional datasource and must:

1. Return a merchant for merchant-001.
2. Return null for an unknown merchant.
3. Return null for an empty identifier.
4. Return the expected merchant data.
5. Behave deterministically across repeated calls.

==================================================
REPOSITORY CONTRACT
==================================================

The repository exposes:

async findById(
    id: string
): Promise<Merchant | null>

The implementation currently returns a merchant only when:

id === "merchant-001"

Expected merchant:

{
    id: "merchant-001",
    name: "Coffee House Santiago",
    legalName: "Coffee House Santiago SpA",
    status: MerchantStatus.ACTIVE,
    createdAt: new Date("2025-01-15")
}

For any other identifier:

return null

==================================================
TEST CASES
==================================================

Implement tests covering ALL of the following cases.

--------------------------------------------------
1. Known merchant
--------------------------------------------------

When findById("merchant-001") is called:

- The result must not be null.
- id must equal "merchant-001".
- name must equal "Coffee House Santiago".
- legalName must equal "Coffee House Santiago SpA".
- status must equal MerchantStatus.ACTIVE.
- createdAt must be a Date.

--------------------------------------------------
2. Exact merchant structure
--------------------------------------------------

Verify that findById("merchant-001") returns exactly:

{
    id: "merchant-001",
    name: "Coffee House Santiago",
    legalName: "Coffee House Santiago SpA",
    status: MerchantStatus.ACTIVE,
    createdAt: new Date("2025-01-15")
}

Use an appropriate Jest assertion such as toStrictEqual().

--------------------------------------------------
3. Unknown merchant
--------------------------------------------------

When findById("merchant-999") is called:

- The result must be null.

--------------------------------------------------
4. Empty merchant identifier
--------------------------------------------------

When findById("") is called:

- The result must be null.

Do NOT add validation to production code.

The test must only verify the current repository behavior.

--------------------------------------------------
5. Different unknown identifiers
--------------------------------------------------

Verify that arbitrary identifiers such as:

- "merchant-002"
- "unknown"
- "test-merchant"

all return null.

Use a parameterized test where appropriate.

--------------------------------------------------
6. Result structure
--------------------------------------------------

For merchant-001, verify that the returned object contains exactly
the expected domain fields:

- id
- name
- legalName
- status
- createdAt

The test should verify the complete object structure.

--------------------------------------------------
7. Repeated calls
--------------------------------------------------

Call findById("merchant-001") multiple times.

Verify that:

- each result is valid;
- each result contains the same expected values;
- the repository behaves deterministically.

Do NOT require object identity between calls.

==================================================
DOMAIN SEMANTICS
==================================================

Use MerchantStatus from the domain entity.

Do not compare the status using a hardcoded string when the domain
enum is available.

The test should validate the domain contract rather than duplicate
implementation details unnecessarily.

==================================================
TESTING PRINCIPLES
==================================================

These are unit tests.

Do NOT:

- access a database;
- access the filesystem;
- access HTTP;
- access environment variables;
- use external services;
- mock the repository itself;
- modify production code.

Instantiate the real:

MockMerchantRepository

The purpose is to test the repository implementation itself.

==================================================
IMPORTS
==================================================

Use type-safe imports.

Import:

MockMerchantRepository

MerchantStatus

When useful, import the Merchant type using a type-only import.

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

Use descriptive test names that explain behavior rather than
implementation details.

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

Do NOT change the repository implementation even if you believe it
could be improved.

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

tests/infrastructure/mocks/MockMerchantRepository.test.ts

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
- the tests use the real MockMerchantRepository;
- the complete test suite passes.
'@ | Set-Content -Encoding UTF8 "prompts\21-mock-merchant-repository-tests.md"