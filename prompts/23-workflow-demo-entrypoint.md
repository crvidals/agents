@'
You are a Principal Software Engineer and Software Architect.

We are implementing the executable entrypoint for the AGIL Workflow
Orchestrator prototype.

The project follows:

- Clean Architecture
- SOLID
- Dependency Injection
- Repository Pattern
- Result Pattern
- Explicit domain contracts
- Separation of application and infrastructure concerns

The objective of this task is to provide a clean, executable entrypoint
for the complete AGIL workflow demonstration.

IMPORTANT:
This task is about wiring and executing the existing workflow.
Do NOT introduce new business rules.
Do NOT modify existing domain entities.
Do NOT modify existing agents.
Do NOT modify the orchestrator behavior.
Do NOT modify repositories.
Do NOT introduce external services.
Do NOT introduce a database.
Do NOT add unnecessary abstractions.

Before making changes:

1. Inspect the existing project structure.
2. Inspect:
   - WorkflowContextFactory
   - WorkflowOrchestrator
   - OnboardingAgentImpl
   - TechnicalConfigurationAgentImpl
   - MockMerchantRepository
   - MockTechnicalConfigurationRepository
   - WorkflowResult
   - AgentResult
   - src/demo/runWorkflow.ts
3. Inspect package.json and the TypeScript configuration.
4. Inspect the existing tests.
5. Reuse the existing architecture and conventions.

## Objective

Create a production-quality executable entrypoint that runs the complete
AGIL workflow using the existing demo composition root.

The entrypoint must:

1. Invoke the existing `runWorkflow()` function from:

   `src/demo/runWorkflow.ts`

2. Be executable directly through Node/tsx.

3. Correctly handle asynchronous execution.

4. Return a non-zero process exit code if the workflow execution throws
   an unexpected error.

5. Avoid duplicating dependency injection or business logic.

6. Keep the composition root in `runWorkflow.ts`.

7. Produce useful console output for the demo.

8. Preserve the existing workflow behavior.

## Expected architecture

The execution flow must remain conceptually:

    Entry Point
        |
        v
    runWorkflow()
        |
        +--> MockMerchantRepository
        |
        +--> MockTechnicalConfigurationRepository
        |
        +--> WorkflowContextFactory
        |
        +--> OnboardingAgentImpl
        |
        +--> TechnicalConfigurationAgentImpl
        |
        +--> WorkflowOrchestrator
        |
        v
    WorkflowResult

The entrypoint must NOT instantiate repositories or agents itself.

## Expected files

Create:

`src/demo/index.ts`

The file should act only as the executable entrypoint.

It should import:

`runWorkflow` from `./runWorkflow.js`

and execute it.

Use an explicit async entrypoint pattern such as:

```ts
async function main(): Promise<void> {
  await runWorkflow();
}

main().catch((error: unknown) => {
  console.error('Workflow execution failed:', error);
  process.exitCode = 1;
});