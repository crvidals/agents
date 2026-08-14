import { randomUUID } from 'node:crypto';
import type { Merchant } from '../../domain/entities/Merchant.js';
import type { WorkflowContext } from '../../domain/entities/WorkflowContext.js';

/**
 * Centralizes the creation of `WorkflowContext` instances.
 *
 * The rest of the application must never manually construct a
 * `WorkflowContext`. Keeping creation logic in a single place makes the
 * workflow easier to evolve, since any change to how a context is built only
 * needs to be applied here.
 */
export class WorkflowContextFactory {
  /**
   * Creates a new `WorkflowContext` for a given merchant.
   *
   * It only builds the object: it assigns a unique workflow identifier and the
   * creation timestamp, and deliberately computes no workflow status.
   *
   * @param merchant - The merchant participating in the workflow execution.
   * @returns A new workflow context referencing the given merchant.
   */
  static create(merchant: Merchant): WorkflowContext {
    return {
      workflowId: randomUUID(),
      merchant,
      startedAt: new Date(),
    };
  }
}