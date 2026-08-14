You are a Principal Software Engineer and Software Architect.

We are performing a targeted architectural remediation of the
AGIL Workflow Orchestrator prototype.

The project follows:

- Clean Architecture
- SOLID
- Dependency Inversion Principle
- Dependency Injection
- Repository Pattern
- Result Pattern
- TypeScript strict mode
- ESM-compatible imports

The prototype already has:

- Merchant domain entity
- TechnicalConfiguration domain entity
- Agent contract
- Repository contracts where applicable
- WorkflowContext
- WorkflowResult
- WorkflowContextFactory
- OnboardingAgentImpl
- TechnicalConfigurationAgentImpl
- WorkflowOrchestrator
- MockMerchantRepository
- MockTechnicalConfigurationRepository
- Executable workflow demo
- Unit tests
- Integration tests

The previous final architecture validation identified one concrete
architectural issue:

The application-layer agents currently depend directly on concrete
infrastructure mock repositories.

This violates the Dependency Inversion Principle because application
code should depend on abstractions rather than infrastructure
implementations.

The goal of this task is to correct that issue with the smallest
possible architectural change.

IMPORTANT:

Do not redesign the application.
Do not introduce unnecessary abstractions.
Do not introduce a dependency injection framework.
Do not introduce a database.
Do not introduce new infrastructure.
Do not modify business behavior.
Do not remove existing tests.
Do not weaken TypeScript strictness.
Do not use `any`.
Do not use `@ts-ignore`.
Do not use `@ts-expect-error`.

The objective is a clean dependency direction:

Domain
  ↑
Application
  ↑
Infrastructure / Demo

The application layer must not import concrete repositories from
infrastructure.

==================================================
1. INSPECT THE CURRENT ARCHITECTURE
==================================================

Before changing anything, inspect at least:

- src/application/agents/OnboardingAgentImpl.ts
- src/application/agents/TechnicalConfigurationAgentImpl.ts
- src/domain/interfaces/
- src/domain/entities/
- src/infrastructure/mocks/MockMerchantRepository.ts
- src/infrastructure/mocks/MockTechnicalConfigurationRepository.ts
- src/demo/runWorkflow.ts
- tests/application/agents/
- tests/integration/
- package.json
- tsconfig.json

Determine exactly which concrete infrastructure classes are currently
imported by application-layer code.

Do not assume the repository contracts already exist.
Inspect the repository first.

==================================================
2. DEFINE OR REUSE REPOSITORY ABSTRACTIONS
==================================================

If an appropriate repository interface already exists, reuse it.

If it does not exist, create the minimum necessary repository
interfaces in the DOMAIN layer.

The repository abstractions must describe only the operations required
by the application agents.

For example, if required by the existing implementation:

MerchantRepository:

    findById(id: string): Promise<Merchant | null>;

TechnicalConfigurationRepository:

    findByMerchantId(merchantId: string):
      Promise<TechnicalConfiguration | null>;

Use the project's existing naming conventions if they differ.

Repository interfaces must not depend on infrastructure.

They must not contain implementation logic.

They must not contain mock-specific concepts.

==================================================
3. UPDATE APPLICATION AGENTS
==================================================

Modify:

- OnboardingAgentImpl
- TechnicalConfigurationAgentImpl

so that their constructors depend on repository abstractions rather
than concrete infrastructure repositories.

For example, the dependency direction should become conceptually:

OnboardingAgentImpl
    ↓
MerchantRepository interface

and:

TechnicalConfigurationAgentImpl
    ↓
TechnicalConfigurationRepository interface

The agents must NOT import:

- MockMerchantRepository
- MockTechnicalConfigurationRepository
- any other concrete infrastructure implementation

The agents must continue performing exactly the same business logic.

Do not change:

- AgentStatus semantics
- diagnostic codes
- warning behavior
- error behavior
- timing behavior
- agent IDs
- agent names
- repository lookup behavior

==================================================
4. UPDATE INFRASTRUCTURE IMPLEMENTATIONS
==================================================

Modify the mock repositories so they implement the corresponding
repository interfaces.

For example:

MockMerchantRepository implements MerchantRepository

MockTechnicalConfigurationRepository implements
TechnicalConfigurationRepository

Do not change their data or observable behavior.

The following existing behavior must remain unchanged:

merchant-001 must resolve to the existing merchant.

Unknown merchant IDs must return null.

merchant-001 technical configuration must continue to have:

paymentIntegrationEnabled = true
webhookEnabled = false
apiCredentialsConfigured = true

Unknown technical configurations must continue returning null.

==================================================
5. UPDATE THE COMPOSITION ROOT
==================================================

The concrete repository implementations should now be wired only at
the composition root.

The intended dependency graph is:

src/demo/index.ts
        |
        v
src/demo/runWorkflow.ts
        |
        +--> MockMerchantRepository
        |
        +--> MockTechnicalConfigurationRepository
        |
        +--> OnboardingAgentImpl
        |
        +--> TechnicalConfigurationAgentImpl
        |
        +--> WorkflowOrchestrator

The composition root is allowed to know both application abstractions
and infrastructure implementations.

Application code is NOT allowed to know infrastructure.

Do not move repository construction into the agents.

Do not introduce service locators.

Do not introduce global singletons.

==================================================
6. UPDATE UNIT TESTS
==================================================

Review the existing unit tests for:

- OnboardingAgentImpl
- TechnicalConfigurationAgentImpl

The tests already use in-memory fake repositories.

Keep that testing strategy.

The fake repositories should implement the corresponding repository
interfaces where appropriate.

Do not replace the fakes with concrete infrastructure mocks.

The unit tests must continue testing the application layer in
isolation.

Do not use jest.mock().

Do not add snapshots.

Preserve all existing test scenarios.

==================================================
7. UPDATE INTEGRATION TESTS
==================================================

The integration test must continue using the real concrete mock
repositories:

- MockMerchantRepository
- MockTechnicalConfigurationRepository

The integration test should therefore validate the actual composition:

Infrastructure implementations
        ↓
Application agents
        ↓
Workflow orchestrator

Do not introduce jest mocks into the integration test.

The expected final workflow behavior must remain:

Workflow status:

WARNING

Technical warning:

TECH_WEBHOOK_DISABLED

Expected agent results:

onboarding:
SUCCESS

technical-configuration:
WARNING

No unexpected errors should be introduced.

==================================================
8. VERIFY DEPENDENCY DIRECTION
==================================================

After the changes, inspect imports throughout src/.

The following rule must hold:

DOMAIN:

Must not import application or infrastructure.

APPLICATION:

Must not import infrastructure.

INFRASTRUCTURE:

May import domain abstractions/entities.

DEMO / COMPOSITION ROOT:

May import application and infrastructure.

Explicitly verify that these files do NOT import infrastructure:

- src/application/agents/OnboardingAgentImpl.ts
- src/application/agents/TechnicalConfigurationAgentImpl.ts

There must be no imports such as:

import { MockMerchantRepository } from
'../../infrastructure/...';

inside application-layer code.

==================================================
9. PRESERVE PUBLIC BEHAVIOR
==================================================

Do not change the externally observable behavior of:

WorkflowContextFactory
WorkflowOrchestrator
OnboardingAgentImpl
TechnicalConfigurationAgentImpl
MockMerchantRepository
MockTechnicalConfigurationRepository
src/demo/index.ts

The demo must still execute exactly once.

The expected demo result remains:

status: WARNING

with:

TECH_WEBHOOK_DISABLED

==================================================
10. VALIDATION
==================================================

Run all applicable validation commands:

npm run typecheck

npm test

npm run lint

npm run demo

If package.json contains:

npm run check

run it as well.

All existing tests must pass.

The final test count should be equal to or greater than the current
baseline of 54 tests.

Do not remove tests to make the suite pass.

==================================================
11. ARCHITECTURAL QUALITY CHECK
==================================================

Before finishing, verify:

- Application depends on abstractions.
- Infrastructure implements abstractions.
- Composition root wires concrete implementations.
- Agents contain no infrastructure imports.
- Repository interfaces live in the domain layer.
- Business behavior has not changed.
- Unit tests remain isolated.
- Integration tests use real mock implementations.
- No dependency injection framework was introduced.
- No unnecessary abstraction was introduced.
- No `any`.
- No `@ts-ignore`.
- No `@ts-expect-error`.
- TypeScript strict mode remains enabled.
- ESM import conventions remain unchanged.

==================================================
12. FINAL REPORT
==================================================

Provide a concise but technical final report containing:

1. Files created.
2. Files modified.
3. Repository abstractions introduced or reused.
4. Application-layer dependency changes.
5. Infrastructure implementation changes.
6. Test changes.
7. Dependency-direction validation.
8. npm run typecheck result.
9. npm test result.
10. npm run lint result.
11. npm run demo result.
12. Final workflow status.
13. Any remaining architectural concerns.

Do not commit changes.

Do not modify unrelated files.

The task is complete only when the dependency inversion issue is
corrected and the complete test suite and demo still pass.