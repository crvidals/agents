import type { AgentStatus } from '../enums/AgentStatus.js';
import type { AgentResult } from './AgentResult.js';

/**
 * The standardized domain result of one complete workflow execution.
 *
 * It summarizes the final outcome of the process while preserving each
 * individual agent result, so the caller and the reporting layer can inspect
 * both the overall status and the per-agent details.
 */
export interface WorkflowResult {
  /**
   * A stable identifier of the workflow execution.
   *
   * It identifies a single execution and does not reference a merchant or an
   * agent.
   */
  readonly workflowId: string;

  /**
   * The final business outcome of the workflow.
   *
   * It uses the same vocabulary as individual agents: SUCCESS means no
   * blocking or warning conditions remain, WARNING means the workflow
   * completed with non-blocking warnings, and FAILED means one or more
   * blocking failures prevented successful completion.
   */
  readonly status: AgentStatus;

  /** The moment in time when the workflow execution started. */
  readonly startedAt: Date;

  /** The moment in time when the workflow execution completed. */
  readonly completedAt: Date;

  /** Total elapsed workflow execution time in milliseconds. */
  readonly durationMs: number;

  /**
   * The results produced by the agents executed as part of the workflow.
   *
   * Each AgentResult is preserved as-is so the status of every individual
   * agent remains distinguishable from the overall workflow status.
   */
  readonly agentResults: readonly AgentResult[];
}