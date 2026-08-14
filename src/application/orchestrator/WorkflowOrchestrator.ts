import type { Agent } from '../../domain/interfaces/Agent.js';
import type { WorkflowContext } from '../../domain/entities/WorkflowContext.js';
import type { AgentResult } from '../../domain/results/AgentResult.js';
import { AgentStatus } from '../../domain/enums/AgentStatus.js';
import type { WorkflowResult } from '../../domain/results/WorkflowResult.js';

/**
 * Coordinates the sequential execution of business agents.
 *
 * It depends only on the `Agent` contract rather than on concrete
 * implementations, so any agent can be added, removed or replaced without
 * modifying the orchestrator (Open/Closed Principle). The orchestrator
 * coordinates; each agent decides the outcome of its own evaluation.
 */
export class WorkflowOrchestrator {
  private readonly agents: readonly Agent[];

  /**
   * Agents are provided through constructor injection and never instantiated
   * internally, keeping the orchestrator decoupled from their implementation.
   *
   * @param agents - The ordered agents to execute.
   */
  constructor(agents: readonly Agent[]) {
    this.agents = agents;
  }

  /**
   * Executes every agent sequentially, storing each result.
   *
   * Failure policy: when an agent returns `FAILED`, the workflow stops
   * immediately and returns the current result. `WARNING` and `SUCCESS`
   * results allow the workflow to continue.
   *
   * @param context - The shared workflow context passed to every agent.
   * @returns The aggregated workflow result with a calculated duration.
   */
  async execute(context: WorkflowContext): Promise<WorkflowResult> {
    const startedAt = new Date();
    const agentResults: AgentResult[] = [];

    for (const agent of this.agents) {
      const result = await agent.execute(context);
      agentResults.push(result);

      if (result.status === AgentStatus.FAILED) {
        return this.buildResult(context.workflowId, startedAt, new Date(), agentResults);
      }
    }

    return this.buildResult(context.workflowId, startedAt, new Date(), agentResults);
  }

  private buildResult(
    workflowId: string,
    startedAt: Date,
    completedAt: Date,
    agentResults: readonly AgentResult[],
  ): WorkflowResult {
    return {
      workflowId,
      status: this.resolveStatus(agentResults),
      startedAt,
      completedAt,
      durationMs: completedAt.getTime() - startedAt.getTime(),
      agentResults,
    };
  }

  private resolveStatus(agentResults: readonly AgentResult[]): AgentStatus {
    if (agentResults.some((result) => result.status === AgentStatus.FAILED)) {
      return AgentStatus.FAILED;
    }

    if (agentResults.some((result) => result.status === AgentStatus.WARNING)) {
      return AgentStatus.WARNING;
    }

    return AgentStatus.SUCCESS;
  }
}