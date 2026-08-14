import type { Merchant } from './Merchant.js';

/**
 * Represents the shared, immutable context of one specific workflow execution.
 *
 * It carries the information that every agent needs in order to evaluate the
 * merchant during a single execution. It intentionally stays small: agent
 * results, errors and infrastructure concerns are modeled elsewhere, so this
 * object only identifies the execution and references its inputs.
 */
export interface WorkflowContext {
  /**
   * A unique identifier of this workflow execution.
   *
   * It is distinct from the merchant identifier: a merchant may participate
   * in multiple workflow executions over time.
   */
  readonly workflowId: string;

  /**
   * The merchant being evaluated during this workflow execution.
   *
   * It references the existing Merchant domain entity rather than copying or
   * redefining its identity.
   */
  readonly merchant: Merchant;

  /** The moment in time when this workflow execution started. */
  readonly startedAt: Date;
}