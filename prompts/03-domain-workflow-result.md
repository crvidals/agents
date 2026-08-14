You are a Staff Software Engineer and Software Architect.

We are implementing the Domain Layer of the AGIL Agent Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Contract First Development
- Dependency Inversion
- Strong typing
- Separation of concerns
- Result Pattern
- Domain independence

Technical stack:

- Node.js 24
- TypeScript 5.9
- ES Modules

==================================================
TASK
==================================================

Create ONLY:

src/domain/results/WorkflowResult.ts

Do not create any other file.

Do not modify any existing file.

Do not install dependencies.

Do not create tests.

Do not create agents.

Do not create the orchestrator.

Do not create services.

Do not create repositories.

Do not create controllers.

Do not create routes.

Do not create infrastructure.

==================================================
DOMAIN CONTEXT
==================================================

The AGIL workflow is composed of multiple specialized agents:

1. Onboarding Agent
2. Catalog Agent
3. Technical Configuration Agent
4. Testing Agent
5. Reporting Agent

A Workflow Orchestrator coordinates their execution.

Each individual agent returns an AgentResult.

WorkflowResult represents the final outcome of the complete workflow.

The orchestrator must be able to return one standardized result to the caller without exposing internal orchestration details.

==================================================
EXISTING CONTRACTS
==================================================

The following domain contracts already exist:

src/domain/enums/AgentStatus.ts

src/domain/results/AgentResult.ts

Import and reuse them.

Do NOT redefine AgentStatus.

Do NOT redefine AgentResult.

Do NOT duplicate AgentDiagnostic.

==================================================
REQUIREMENTS
==================================================

WorkflowResult must represent the outcome of one complete workflow execution.

It must contain, at minimum:

1. workflowId
2. status
3. startedAt
4. completedAt
5. durationMs
6. agentResults

==================================================
FIELD SEMANTICS
==================================================

workflowId:

A stable identifier representing the workflow execution.

It identifies one workflow execution, not a merchant and not an agent.

Use a string.

--------------------------------------------------

status:

The overall workflow status.

Use the existing AgentStatus enum.

Do not create WorkflowStatus.

The workflow uses the same standardized status vocabulary:

- SUCCESS
- WARNING
- FAILED

The status represents the final business outcome of the workflow.

--------------------------------------------------

startedAt:

Timestamp indicating when workflow execution started.

Use Date.

--------------------------------------------------

completedAt:

Timestamp indicating when workflow execution completed.

Use Date.

--------------------------------------------------

durationMs:

Total elapsed workflow execution time in milliseconds.

Use number.

Do not calculate this value inside the domain result model.

--------------------------------------------------

agentResults:

The results produced by the individual agents executed as part of the workflow.

Use AgentResult.

The collection must be immutable.

==================================================
STATUS SEMANTICS
==================================================

The WorkflowResult status is the final outcome of the workflow.

Conceptually:

SUCCESS:

All required agents completed successfully and no blocking or warning conditions remain.

WARNING:

The workflow completed, but one or more agents reported non-blocking warnings.

FAILED:

The workflow could not successfully complete because one or more blocking failures occurred.

Do not implement the status calculation.

The orchestrator will be responsible for determining the final status.

WorkflowResult only represents the result.

==================================================
AGENT RESULT COLLECTION
==================================================

agentResults must preserve the results of individual agents.

Do not flatten or transform the AgentResult data.

Do not replace AgentResult with strings or generic objects.

The orchestrator and reporting layer must be able to inspect each individual agent result.

Use:

readonly AgentResult[]

or an equivalent readonly collection type.

Do not expose mutable collections.

==================================================
ARCHITECTURAL CONSTRAINTS
==================================================

WorkflowResult belongs to the Domain Layer.

Therefore it must have:

- zero framework dependencies
- zero infrastructure dependencies
- zero HTTP dependencies
- zero database dependencies
- zero external API dependencies

Allowed project dependencies:

- AgentStatus
- AgentResult

==================================================
BUSINESS LOGIC
==================================================

Do not implement business logic.

Do not calculate workflow status.

Do not calculate durationMs.

Do not execute agents.

Do not handle exceptions.

Do not persist results.

Do not serialize results.

Do not implement orchestration.

This file defines the domain result model only.

==================================================
IMMUTABILITY
==================================================

Use:

- readonly properties
- readonly collections

Do not provide setters.

Do not expose mutable state.

The result represents a completed workflow execution.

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
- mutable public properties
- type assertions without a strong reason

==================================================
DESIGN CONSTRAINTS
==================================================

Do NOT introduce:

- WorkflowStatus enum
- Result<T>
- Either
- Maybe
- factories
- builders
- base classes
- service classes
- orchestration logic

Keep the contract intentionally simple.

The goal is a clear domain representation of a workflow execution result.

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

- what WorkflowResult represents
- what workflowId represents
- what status represents
- what the timestamps represent
- what durationMs represents
- what agentResults represents
- the distinction between workflow status and individual agent status

Do not write comments that merely repeat property names.

==================================================
VALIDATION
==================================================

After implementation:

1. Verify the file exists.
2. Verify AgentStatus is imported from the existing domain enum.
3. Verify AgentResult is imported from the existing domain result.
4. Verify no other files were created.
5. Verify no unrelated files were modified.
6. Verify the collection is immutable.
7. Verify there are no duplicate domain types.
8. Run TypeScript type checking.
9. Report any TypeScript errors.

Do not modify unrelated files to fix errors.

==================================================
STOP CONDITION
==================================================

Stop after completing:

src/domain/results/WorkflowResult.ts

Do not continue to Merchant.

Do not continue to WorkflowContext.

Do not continue to Agent.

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