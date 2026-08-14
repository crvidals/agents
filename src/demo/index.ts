import { runWorkflow } from './runWorkflow.js';

async function main(): Promise<void> {
  await runWorkflow();
}

main().catch((error: unknown) => {
  console.error('Workflow execution failed:', error);
  process.exitCode = 1;
});