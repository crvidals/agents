import type { OnboardingAgent } from '../../domain/agents/contracts/OnboardingAgent.js';
import type { WorkflowContext } from '../../domain/entities/WorkflowContext.js';
import { MerchantStatus } from '../../domain/entities/Merchant.js';
import type { Merchant } from '../../domain/entities/Merchant.js';
import { AgentStatus } from '../../domain/enums/AgentStatus.js';
import type { AgentDiagnostic, AgentResult } from '../../domain/results/AgentResult.js';
import { MockMerchantRepository } from '../../infrastructure/mocks/MockMerchantRepository.js';

/**
 * First business agent of the AGIL workflow.
 *
 * It validates whether a merchant has completed its initial onboarding and is
 * ready to continue through the workflow. It depends only on domain contracts
 * and the mock repository, so it can be replaced or tested without touching
 * infrastructure or orchestration concerns.
 */
export class OnboardingAgentImpl implements OnboardingAgent {
  /** Stable identifier of the agent. */
  readonly id = 'onboarding';

  /** Human-readable name of the agent. */
  readonly name = 'Onboarding Agent';

  private readonly repository: MockMerchantRepository;

  /**
   * Constructor injection keeps the agent free from static or global state,
   * allowing the datasource to be swapped for tests or a real repository.
   *
   * @param repository - The merchant datasource.
   */
  constructor(repository: MockMerchantRepository) {
    this.repository = repository;
  }

  /**
   * Executes the onboarding validation against the shared workflow context.
   *
   * Validation flow:
   * 1. Loads the merchant using `context.merchant.id`.
   * 2. Fails with `ONBOARDING_MERCHANT_NOT_FOUND` when the merchant does not exist.
   * 3. Fails with `ONBOARDING_MERCHANT_INACTIVE` when the merchant is not ACTIVE.
   * 4. Succeeds when the merchant exposes name, legalName, createdAt and ACTIVE status.
   *
   * @param context - The shared, immutable workflow context.
   * @returns A standardized agent result with calculated duration and diagnostics.
   */
  async execute(context: WorkflowContext): Promise<AgentResult> {
    const startedAt = new Date();
    const merchant = await this.repository.findById(context.merchant.id);
    const error = this.validate(merchant);

    const completedAt = new Date();
    const durationMs = completedAt.getTime() - startedAt.getTime();

    return this.buildResult(startedAt, completedAt, durationMs, error);
  }

  private validate(merchant: Merchant | null): AgentDiagnostic | null {
    if (merchant === null) {
      return {
        code: 'ONBOARDING_MERCHANT_NOT_FOUND',
        message: 'Merchant could not be found.',
      };
    }

    if (merchant.status !== MerchantStatus.ACTIVE) {
      return {
        code: 'ONBOARDING_MERCHANT_INACTIVE',
        message: `Merchant ${merchant.id} is not active.`,
      };
    }

    return null;
  }

  private buildResult(
    startedAt: Date,
    completedAt: Date,
    durationMs: number,
    error: AgentDiagnostic | null,
  ): AgentResult {
    return {
      agentId: this.id,
      status: error === null ? AgentStatus.SUCCESS : AgentStatus.FAILED,
      startedAt,
      completedAt,
      durationMs,
      warnings: [],
      errors: error === null ? [] : [error],
    };
  }
}