import type { Agent } from '../../interfaces/Agent.js';

/**
 * Represents the Technical Configuration Agent, the second business agent of
 * the AGIL workflow.
 *
 * Its responsibility is validating that the merchant technical setup is ready
 * before production, for example: POS integration enabled, payment
 * integration active, webhook configured, and API credentials present. The
 * interface models only the business capability.
 */
export interface TechnicalConfigurationAgent extends Agent {
  /**
   * Intentionally declares no additional members.
   *
   * The inherited `execute()` contract is sufficient for the current behavior.
   * This specialized interface exists so future technical-configuration
   * operations can be added here without modifying the generic `Agent`
   * contract (Interface Segregation Principle).
   */
}