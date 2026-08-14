import type { WorkflowContext } from '../entities/WorkflowContext.js';
import type { AgentResult } from '../results/AgentResult.js';

/**
 * Defines the minimum contract that every business agent must expose in the
 * AGIL workflow.
 *
 * The Orchestrator depends only on this contract, so any specialized agent
 * (Onboarding, Catalog, Technical Configuration, Testing, Reporting) can be
 * executed without knowing how it is implemented internally.
 */
export interface Agent {
  /**
   * A stable identifier of the agent.
   *
   * It is a plain string (for example, "onboarding") and never references a
   * concrete class, so results can be correlated independently of the agent
   * implementation.
   */
  readonly id: string;

  /** A human-readable name of the agent, intended for people. */
  readonly name: string;

  /**
   * Executes the agent against the shared workflow context.
   *
   * The context carries the execution identity and its inputs (the merchant),
   * keeping the agent free from infrastructure concerns such as HTTP,
   * persistence, logging or configuration.
   *
   * @param context - The shared, immutable context of the workflow execution.
   * @returns A standardized domain result that the Orchestrator can consume
   *   without knowing how the agent is implemented.
   */
  execute(context: WorkflowContext): Promise<AgentResult>;
}