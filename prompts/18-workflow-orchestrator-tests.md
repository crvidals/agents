@'
You are a Principal Software Engineer and Software Architect.

We are implementing unit tests for the Workflow Orchestrator of the
AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Result Pattern
- Domain-driven design
- ES Modules
- TypeScript 5.9
- Jest

==================================================
TASK
==================================================

Create ONLY:

tests/application/orchestrator/WorkflowOrchestrator.test.ts

Do NOT modify any existing production files.

Do NOT modify:

- WorkflowOrchestrator.ts
- Agent.ts
- AgentResult.ts
- WorkflowResult.ts
- AgentStatus.ts
- jest.config.ts
- package.json

==================================================
PURPOSE
==================================================

Create focused unit tests for:

src/application/orchestrator/WorkflowOrchestrator.ts

The tests must verify the orchestration behavior independently from
real agents, repositories, databases or infrastructure.

Use lightweight fake agents implementing the existing Agent contract.

Do NOT use:

- MockMerchantRepository
- MockTechnicalConfigurationRepository
- OnboardingAgentImpl
- TechnicalConfigurationAgentImpl
- real databases
- HTTP
- filesystem
- external APIs

==================================================
TEST STRATEGY
==================================================

Create an in-memory FakeAgent that implements Agent.

The fake agent must:

- expose id
- expose name
- receive a predefined AgentResult
- record how many times execute() was called
- record the WorkflowContext received
- return the predefined AgentResult

The tests must use this fake agent instead of concrete application agents.

==================================================
TEST CASES
==================================================

Implement tests covering ALL of the following scenarios.

--------------------------------------------------
1. NO AGENTS
--------------------------------------------------

When the orchestrator receives an empty agent list:

Expected:

status = SUCCESS

agentResults = []

durationMs >= 0

startedAt is Date

completedAt is Date

--------------------------------------------------
2. SINGLE SUCCESSFUL AGENT
--------------------------------------------------

Given one agent returning SUCCESS:

Expected:

workflow status = SUCCESS

agentResults contains exactly one result

the exact AgentResult returned by the agent is preserved

the agent is executed exactly once

--------------------------------------------------
3. MULTIPLE SUCCESSFUL AGENTS
--------------------------------------------------

Given multiple agents returning SUCCESS:

Expected:

all agents execute

execution occurs sequentially

agentResults preserve the same order as the agents supplied
to the constructor

workflow status = SUCCESS

--------------------------------------------------
4. WARNING
--------------------------------------------------

Given agents where one returns WARNING and none returns FAILED:

Expected:

workflow status = WARNING

all applicable agents continue executing

the WARNING result is preserved in agentResults

--------------------------------------------------
5. FAILED AGENT
--------------------------------------------------

Given an agent returning FAILED:

Expected:

workflow status = FAILED

the failed result is preserved

the orchestrator stops immediately after the failed agent

agents after the failed agent are NOT executed

--------------------------------------------------
6. FAILED TAKES PRECEDENCE
--------------------------------------------------

Given previous WARNING results followed by a FAILED result:

Expected:

workflow status = FAILED

the WARNING result remains preserved

the FAILED result remains preserved

agents after the FAILED agent are not executed

--------------------------------------------------
7. WARNING DOES NOT STOP EXECUTION
--------------------------------------------------

Given:

Agent A -> SUCCESS

Agent B -> WARNING

Agent C -> SUCCESS

Expected:

all three agents execute

workflow status = WARNING

agentResults length = 3

results preserve execution order

--------------------------------------------------
8. SAME WORKFLOW CONTEXT
--------------------------------------------------

Given multiple agents:

Expected:

every executed agent receives the exact same WorkflowContext
object passed to orchestrator.execute()

Do not recreate or mutate the context inside the test.

--------------------------------------------------
9. RESULT TIMING
--------------------------------------------------

Verify:

startedAt is a Date

completedAt is a Date

durationMs >= 0

completedAt >= startedAt

--------------------------------------------------
10. WORKFLOW ID
--------------------------------------------------

Given a WorkflowContext with:

workflowId = "workflow-001"

Expected:

WorkflowResult.workflowId === "workflow-001"

The orchestrator must not generate a new workflow ID.

==================================================
EXECUTION ORDER
==================================================

The tests must verify sequential execution.

Use a shared execution array.

For example:

agent A records "A"

agent B records "B"

agent C records "C"

Expected:

["A", "B", "C"]

For the FAILED scenario:

agent A records "A"

agent B records "B" and returns FAILED

agent C must not execute

Expected:

["A", "B"]

==================================================
AGENT RESULT HELPERS
==================================================

Create small test helpers to construct AgentResult values.

They may create:

SUCCESS

WARNING

FAILED

results.

Use the existing AgentStatus enum.

Do not duplicate the domain contract.

==================================================
WORKFLOW CONTEXT
==================================================

Create a minimal valid WorkflowContext using the existing domain types.

Use:

workflowId: "workflow-001"

and a valid Merchant object.

Do not modify WorkflowContext or Merchant.

==================================================
ASSERTIONS
==================================================

Assertions must verify behavior, not implementation details.

Prefer:

toEqual

toStrictEqual

toHaveLength

toHaveBeenCalledTimes

toBe

toBeInstanceOf

toBeGreaterThanOrEqual

toContain

toEqual

Do not test private methods directly.

==================================================
TYPE SAFETY
==================================================

Strict TypeScript.

No any.

No unknown.

Do not use type assertions to bypass the domain contracts.

FakeAgent must correctly implement Agent.

==================================================
ARCHITECTURE
==================================================

The tests must demonstrate that WorkflowOrchestrator depends on
the Agent abstraction rather than concrete agent implementations.

Do not import:

OnboardingAgentImpl

TechnicalConfigurationAgentImpl

MockMerchantRepository

MockTechnicalConfigurationRepository

==================================================
DOCUMENTATION
==================================================

Add concise comments only where they clarify an important architectural
or behavioral decision.

Avoid excessive comments.

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

Then:

npm test

All existing tests must continue passing.

==================================================
STOP
==================================================

Stop after creating:

tests/application/orchestrator/WorkflowOrchestrator.test.ts

Do not modify production code.

Do not refactor existing tests.

Do not add dependencies.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

Number of tests added

Number of tests executed

Test results

TypeScript validation

Issues found

Confirm that no production files were modified.
'@ | Set-Content -Encoding UTF8 prompts\18-workflow-orchestrator-tests.md