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

src/domain/entities/Merchant.ts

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

AGIL automates the operational workflow that occurs after a
merchant completes its initial configuration and before the
merchant reaches a stable volume of orders.

The workflow evaluates the merchant through several specialized agents:

1. Onboarding Agent
2. Catalog Agent
3. Technical Configuration Agent
4. Testing Agent
5. Reporting Agent

The first prototype will use a fictional merchant and simulated data.

Merchant is a core domain entity representing the commerce being
evaluated by the workflow.

==================================================
RESPONSIBILITY
==================================================

Merchant represents the identity and basic business information
required to identify a commerce within the AGIL workflow.

Merchant must NOT contain:

- agent logic
- orchestration logic
- onboarding rules
- catalog validation rules
- technical integration logic
- HTTP concerns
- persistence logic
- database models
- external API models

Those responsibilities belong to other domain components or layers.

==================================================
REQUIRED PROPERTIES
==================================================

Merchant must contain:

1. id
2. name
3. legalName
4. status
5. createdAt

--------------------------------------------------
id

Stable unique identifier of the merchant.

Use string.

It identifies the merchant independently of any workflow execution.

--------------------------------------------------
name

Commercial name of the merchant.

Use string.

--------------------------------------------------
legalName

Legal/business registered name.

Use string.

--------------------------------------------------
status

Represents the merchant's current lifecycle state within AGIL.

Create a dedicated domain enum:

MerchantStatus

with exactly:

- ACTIVE
- INACTIVE

Do NOT reuse AgentStatus for merchant lifecycle.

Do NOT add onboarding statuses.

Do NOT add workflow statuses.

The merchant lifecycle status and agent execution status are
different domain concepts.

--------------------------------------------------
createdAt

Timestamp representing when the merchant entity was created.

Use Date.

==================================================
DESIGN DECISION
==================================================

Merchant is a domain entity.

Do not model it as:

- database entity
- ORM model
- DTO
- API response
- persistence document

Do not add:

- decorators
- serialization annotations
- database metadata
- framework-specific types

==================================================
IMMUTABILITY
==================================================

Merchant should expose immutable state where practical.

Use:

- readonly properties
- readonly collections if any are introduced

Do not expose setters.

Do not expose mutable public state.

==================================================
TYPE SAFETY
==================================================

Use strict TypeScript typing.

Do not use:

- any
- implicit any
- unnecessary unknown
- type assertions without a strong reason
- unnecessary generics
- inheritance

Prefer explicit domain types.

==================================================
DEPENDENCIES
==================================================

Merchant must have zero dependencies on:

- Express
- Node.js framework APIs
- databases
- repositories
- HTTP
- infrastructure
- external SDKs

The only allowed dependency is a domain-local MerchantStatus type.

==================================================
BUSINESS LOGIC
==================================================

Do not implement business logic.

Do not validate the merchant.

Do not validate the name.

Do not validate the legal name.

Do not generate IDs.

Do not calculate dates.

Do not perform persistence.

Do not execute workflows.

Do not implement lifecycle transitions.

This task defines the domain entity structure only.

==================================================
IMPORTANT MODELING CONSTRAINT
==================================================

Do NOT add catalog information to Merchant.

Do NOT add technical configuration to Merchant.

Do NOT add onboarding configuration to Merchant.

Do NOT add orders to Merchant.

Do NOT add workflow results to Merchant.

These concerns will be represented by other domain concepts.

Keep Merchant intentionally small.

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

- what Merchant represents
- what id represents
- what name represents
- what legalName represents
- what MerchantStatus represents
- what createdAt represents

Document the distinction between merchant lifecycle state
and agent execution status where useful.

Do not write comments that merely repeat property names.

==================================================
VALIDATION
==================================================

After implementation:

1. Verify src/domain/entities/Merchant.ts exists.
2. Verify MerchantStatus is defined as a domain-local type.
3. Verify AgentStatus is NOT reused for MerchantStatus.
4. Verify no framework dependencies exist.
5. Verify no business logic was introduced.
6. Verify all properties are readonly.
7. Verify no unrelated files were created.
8. Verify no unrelated files were modified.
9. Run TypeScript type checking.
10. Report any TypeScript errors.

Do not modify unrelated files to fix errors.

==================================================
STOP CONDITION
==================================================

Stop after completing the Merchant domain entity.

Do not continue to WorkflowContext.

Do not create Agent.

Do not create Onboarding Agent.

Do not create Technical Configuration Agent.

Do not create mocks.

Do not create the orchestrator.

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