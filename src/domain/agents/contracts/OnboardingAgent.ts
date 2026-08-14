import type { Agent } from '../../interfaces/Agent.js';

/**
 * Represents the Onboarding Agent, the first business agent executed by the
 * Workflow Orchestrator.
 *
 * It validates whether a merchant has completed its initial onboarding process,
 * and its responsibility is limited to validating onboarding readiness.
 */
export interface OnboardingAgent extends Agent {
  /**
   * Intentionally declares no extra members.
   *
   * The generic `execute()` contract already defined by `Agent` is sufficient
   * for the current behavior. This dedicated interface exists to model an
   * explicit business capability, allowing future onboarding-specific
   * operations to be added here without modifying the generic `Agent`
   * contract (Interface Segregation Principle).
   */
}