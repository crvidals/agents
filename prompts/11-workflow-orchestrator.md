You are a Principal Software Engineer and Software Architect.

We are implementing the Workflow Orchestrator of the AGIL technical challenge.

The project follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Open/Closed Principle
- Result Pattern
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/application/orchestrator/WorkflowOrchestrator.ts

Do NOT modify any existing files.

==================================================
PURPOSE
==================================================

The Workflow Orchestrator coordinates the execution of business agents.

It knows nothing about the internal implementation of each agent.

It only depends on the Agent contract.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

Agent

WorkflowContext

WorkflowResult

AgentResult

AgentStatus

==================================================
CONSTRUCTOR
==================================================

Receive an array of Agent.

constructor(
    agents: readonly Agent[]
)

Do not instantiate agents internally.

==================================================
EXECUTION
==================================================

Execute every agent sequentially.

The output of each execution must be stored.

==================================================
FAILURE POLICY
==================================================

If an agent returns:

FAILED

Stop the workflow immediately.

Return the WorkflowResult.

If an agent returns:

WARNING

Continue.

If SUCCESS

Continue.

==================================================
WORKFLOW STATUS
==================================================

FAILED

If any executed agent failed.

WARNING

If no failures occurred but at least one warning exists.

SUCCESS

Otherwise.

==================================================
WORKFLOW RESULT
==================================================

Populate:

workflowId

status

startedAt

completedAt

durationMs

agentResults

Duration must be calculated.

==================================================
IMPLEMENTATION
==================================================

Keep methods small.

Extract private methods whenever appropriate.

Avoid duplicated code.

No business rules.

The orchestrator coordinates.

Agents decide.

==================================================
FORBIDDEN
==================================================

Do not use:

Express

Repository

Console

Logger

HTTP

Database

Environment variables

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

==================================================
DOCUMENTATION
==================================================

Explain:

Purpose of the orchestrator.

Why it depends on Agent instead of implementations.

Sequential execution strategy.

Failure policy.

==================================================
VALIDATION
==================================================

Run TypeScript validation.

==================================================
STOP
==================================================

Stop after creating WorkflowOrchestrator.ts

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found