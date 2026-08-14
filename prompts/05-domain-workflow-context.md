You are a Staff Software Engineer and Domain Architect.

We are implementing the Domain Layer of the AGIL Agent Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Contract First Development
- Dependency Inversion
- Strong typing
- Separation of concerns
- Domain independence
- Composition over inheritance

Technical stack:

- Node.js 24
- TypeScript 5.9
- ES Modules

==================================================
TASK
==================================================

Create ONLY:

src/domain/entities/WorkflowContext.ts

Do not create any other file.

Do not modify any existing file.

Do not install dependencies.

Do not create tests.

Do not create agents.

Do not create services.

Do not create repositories.

Do not create controllers.

Do not create routes.

Do not create infrastructure.

==================================================
DOMAIN CONTEXT
==================================================

AGIL coordinates several specialized agents as part of a merchant
onboarding workflow.

The workflow currently includes:

1. Onboarding Agent
2. Catalog Agent
3. Technical Configuration Agent
4. Testing Agent
5. Reporting Agent

An Orchestrator coordinates the execution of these agents.

WorkflowContext represents the shared, immutable context of ONE
specific workflow execution.

It provides the information that agents need in order to evaluate
the merchant.

==================================================
RESPONSIBILITY
==================================================

WorkflowContext must represent execution-scoped domain context.

It must NOT become a generic container for arbitrary application data.

It must contain only information that is genuinely shared across
multiple agents during one workflow execution.

==================================================
REQUIRED PROPERTIES
==================================================

WorkflowContext must contain:

1. workflowId
2. merchant
3. startedAt

--------------------------------------------------
workflowId

A unique identifier for this specific workflow execution.

This is NOT the merchant ID.

A merchant may participate in multiple workflow executions.

Use string.

--------------------------------------------------
merchant

The merchant being evaluated during this workflow execution.

Use the existing Merchant domain entity.

Import Merchant from:

src/domain/entities/Merchant.ts

Do not redefine Merchant.

--------------------------------------------------
startedAt

Timestamp representing when this workflow execution started.

Use Date.

==================================================
OPTIONAL EXECUTION METADATA
==================================================

Do NOT add additional properties unless they are clearly required
by the current domain contract.

Do not add:

- request objects
- HTTP metadata
- database connections
- logger instances
- API clients
- configuration objects
- authentication tokens
- catalog data
- technical integration data
- order data
- agent results
- errors
- Express types
- infrastructure dependencies

These concerns belong to other layers or domain concepts.

==================================================
IMMUTABILITY
==================================================

WorkflowContext must be immutable.

Use:

- readonly properties

Do not provide setters.

Do not expose mutable state.

The context represents a snapshot of the workflow execution inputs.

==================================================
TYPE SAFETY
==================================================

Use strict TypeScript typing.

Do not use:

- any
- implicit any
- unnecessary unknown
- unnecessary generics
- inheritance
- type assertions without a strong reason

Use the existing Merchant type.

==================================================
ARCHITECTURAL PRINCIPLE
==================================================

WorkflowContext is a domain concept.

It must remain framework-agnostic.

It must have zero dependencies on:

- Express
- HTTP
- databases
- repositories
- infrastructure
- external SDKs
- environment variables
- configuration files

The only allowed project dependency is:

Merchant

==================================================
BUSINESS LOGIC
==================================================

Do not implement business logic.

Do not validate the merchant.

Do not generate workflow IDs.

Do not generate timestamps.

Do not calculate workflow status.

Do not execute agents.

Do not store agent results.

Do not orchestrate agents.

Do not persist anything.

This file only defines the execution context contract.

==================================================
DESIGN CONSTRAINTS
==================================================

Do NOT create:

- WorkflowContextFactory
- WorkflowContextBuilder
- WorkflowContextService
- generic Context<T>
- mutable context objects
- state transition methods

Keep the model explicit and intentionally small.

==================================================
IMPORTANT DISTINCTION
==================================================

Merchant represents the commerce entity.

WorkflowContext represents one execution involving that merchant.

Therefore:

Merchant
  └── identifies the commerce

WorkflowContext
  ├── identifies one workflow execution
  ├── references the merchant
  └── records when that execution started

Do not merge these concepts.

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

- what WorkflowContext represents
- why workflowId is different from merchant.id
- what merchant represents in the context
- what startedAt represents
- why the context intentionally remains small

Do not write comments that merely repeat property names.

==================================================
VALIDATION
==================================================

After implementation:

1. Verify src/domain/entities/WorkflowContext.ts exists.
2. Verify Merchant is imported from the existing domain entity.
3. Verify Merchant is not redefined.
4. Verify all properties are readonly.
5. Verify no framework dependencies exist.
6. Verify no business logic exists.
7. Verify no additional unrelated properties were added.
8. Verify no unrelated files were created.
9. Verify no unrelated files were modified.
10. Run TypeScript type checking.
11. Report any TypeScript errors.

Do not modify unrelated files to fix errors.

==================================================
STOP CONDITION
==================================================

Stop after completing WorkflowContext.

Do not create Agent.

Do not create agent implementations.

Do not create mocks.

Do not create the orchestrator.

Do not create services.

Do not create tests.

==================================================
FINAL REPORT
==================================================

After completing the task, report:

- files created
- files modified
- dependencies added
- TypeScript validation result
- any issues encountered

Keep the final report concise.