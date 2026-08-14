@'
You are a Principal Software Engineer and Software Architect.

We are performing a final architectural and quality validation of the
AGIL Workflow Orchestrator prototype.

The project follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Repository Pattern
- Result Pattern
- Explicit domain contracts
- Separation of application and infrastructure concerns

The objective of this task is NOT to add new functionality.

The objective is to perform a final consistency, architecture, testing,
and executable-demo validation of the prototype built so far.

IMPORTANT:

Do NOT refactor the project unnecessarily.

Do NOT introduce new features.

Do NOT add dependencies.

Do NOT change business behavior merely to make a test pass.

Do NOT rewrite working code without a concrete architectural reason.

Do NOT modify tests simply to hide failures.

Before making any changes, inspect the complete project structure.

## 1. Files and areas to inspect

Inspect at minimum:

### Domain

- src/domain/entities
- src/domain/enums
- src/domain/interfaces
- src/domain/results

### Application

- src/application/agents
- src/application/factories
- src/application/orchestrator

### Infrastructure

- src/infrastructure/mocks

### Demo

- src/demo/runWorkflow.ts
- src/demo/index.ts

### Tests

- tests/application
- tests/infrastructure
- tests/integration

Also inspect:

- package.json
- tsconfig.json
- jest.config.ts
- README.md
- docs/architecture.md
- docs/decisions.md

## 2. Architecture validation

Verify that the project respects the following dependency direction:

    Domain
       ↑
    Application
       ↑
    Infrastructure / Composition Root

The domain must not depend on infrastructure.

The application layer must depend on abstractions/contracts rather than
concrete infrastructure implementations where appropriate.

Repositories must be accessed through repository contracts.

Agents must not instantiate repositories internally.

WorkflowOrchestrator must not instantiate agents internally.

WorkflowContextFactory must not contain business orchestration logic.

The demo composition root may instantiate concrete infrastructure
implementations.

## 3. Composition Root validation

Verify that:

`src/demo/runWorkflow.ts`

is responsible for wiring dependencies only.

It may:

- instantiate repositories
- obtain the merchant
- create WorkflowContext
- instantiate agents
- instantiate WorkflowOrchestrator
- execute the workflow
- display the resulting WorkflowResult

It must NOT contain duplicated business rules.

Verify that:

`src/demo/index.ts`

is only the executable entrypoint.

It must NOT instantiate repositories or agents.

It must NOT duplicate the workflow composition.

It should call:

`runWorkflow()`

and correctly handle unexpected errors.

## 4. Workflow behavior validation

The complete demo workflow must continue to produce:

    Workflow status: WARNING

because:

- merchant-001 exists
- merchant-001 is ACTIVE
- onboarding succeeds
- technical configuration exists
- payment integration is enabled
- API credentials are configured
- webhook is disabled
- webhook disabled is a warning, not a blocking failure

The expected diagnostic is:

`TECH_WEBHOOK_DISABLED`

Verify that this behavior is represented consistently across:

- TechnicalConfigurationAgentImpl
- WorkflowOrchestrator
- integration tests
- demo execution

## 5. Test coverage validation

Inspect the existing tests and verify that the following areas are covered:

### OnboardingAgentImpl

- ACTIVE merchant
- merchant not found
- INACTIVE merchant
- repository lookup
- timing/result metadata

### TechnicalConfigurationAgentImpl

- valid configuration
- webhook disabled
- payment integration disabled
- API credentials missing
- multiple blocking errors
- configuration not found
- repository lookup
- timing
- identity

### WorkflowOrchestrator

- no agents
- successful agent
- multiple agents
- sequential execution
- warning continuation
- failure short-circuit
- warning followed by failure
- context propagation
- workflow ID
- timing

### WorkflowContextFactory

- context creation
- merchant reference preservation
- UUID v4 workflow ID
- unique workflow IDs
- startedAt
- no result fields
- merchant immutability

### Mock repositories

Verify both mock repositories have deterministic tests covering:

- known identifiers
- unknown identifiers
- empty identifiers
- expected entity/configuration structure

### Integration test

Verify the complete workflow integration test uses:

- real mock repositories
- real factory
- real agents
- real orchestrator

and does NOT use:

- jest.mock()
- fake agents
- mocked orchestrators
- mocked repositories

## 6. Test quality

Look for:

- unnecessary duplication
- weak assertions
- tests coupled to implementation details
- tests that merely duplicate TypeScript behavior
- inappropriate mocks
- flaky timing assertions
- hidden assumptions
- unnecessary dependencies

Do not rewrite tests unless there is a concrete problem.

If everything is already appropriate, leave the tests unchanged.

## 7. TypeScript quality

Verify:

- strict TypeScript compatibility
- no `any`
- no unnecessary type assertions
- no ignored TypeScript errors
- imports follow the existing `.js` ESM convention
- no dead code introduced by the demo entrypoint
- no duplicate executable invocation

Pay particular attention to:

`src/demo/runWorkflow.ts`

and

`src/demo/index.ts`

The workflow must execute exactly once when running:

`npx tsx src/demo/index.ts`

## 8. Package and configuration validation

Inspect package.json and verify that:

- test scripts are appropriate
- typecheck script works
- Jest configuration is compatible with TypeScript
- no unnecessary dependencies were introduced
- `@types/jest` is correctly declared if still required
- ts-jest configuration is consistent with the project module system

Do not change configuration unless a real issue is found.

## 9. Documentation consistency

Inspect:

- README.md
- docs/architecture.md
- docs/decisions.md

Check whether they accurately describe the current implementation.

If documentation is materially incorrect because of the work performed
during this workflow, update only the necessary documentation.

Do NOT create documentation merely for the sake of increasing file count.

## 10. Git/change hygiene

Inspect:

```powershell
git status --short