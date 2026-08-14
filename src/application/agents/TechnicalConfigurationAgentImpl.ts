import type { TechnicalConfigurationAgent } from '../../domain/agents/contracts/TechnicalConfigurationAgent.js';
import type { WorkflowContext } from '../../domain/entities/WorkflowContext.js';
import type { TechnicalConfiguration } from '../../domain/entities/TechnicalConfiguration.js';
import { AgentStatus } from '../../domain/enums/AgentStatus.js';
import type { AgentDiagnostic, AgentResult } from '../../domain/results/AgentResult.js';
import type { TechnicalConfigurationRepository } from '../../domain/interfaces/TechnicalConfigurationRepository.js';

/**
 * Second business agent of the AGIL workflow.
 *
 * It validates whether a merchant is technically ready before production by
 * evaluating only its technical configuration. It does not execute workflow
 * logic, communicate over HTTP or log anything.
 */
export class TechnicalConfigurationAgentImpl implements TechnicalConfigurationAgent {
  /** Stable identifier of the agent. */
  readonly id = 'technical-configuration';

  /** Human-readable name of the agent. */
  readonly name = 'Technical Configuration Agent';

  private readonly repository: TechnicalConfigurationRepository;

  /**
   * Constructor injection keeps the agent decoupled from how the datasource is
   * built, allowing it to be swapped for tests or a real repository.
   *
   * @param repository - The technical configuration datasource.
   */
  constructor(repository: TechnicalConfigurationRepository) {
    this.repository = repository;
  }

  /**
   * Executes the technical readiness validation against the shared workflow
   * context.
   *
   * Validation flow:
   * 1. Loads the configuration using `context.merchant.id`.
   * 2. Fails with `TECH_CONFIGURATION_NOT_FOUND` when no configuration exists.
   * 3. Fails with `TECH_PAYMENT_INTEGRATION_DISABLED` when payment is disabled.
   * 4. Fails with `TECH_API_CREDENTIALS_MISSING` when credentials are absent.
   * 5. Warns with `TECH_WEBHOOK_DISABLED` when the webhook is disabled; the
   *    workflow continues.
   * 6. Succeeds otherwise.
   *
   * @param context - The shared, immutable workflow context.
   * @returns A standardized agent result with calculated duration and diagnostics.
   */
  async execute(context: WorkflowContext): Promise<AgentResult> {
    const startedAt = new Date();
    const configuration = await this.repository.findByMerchantId(context.merchant.id);
    const { errors, warnings } = this.validate(configuration);

    const completedAt = new Date();
    const durationMs = completedAt.getTime() - startedAt.getTime();

    return this.buildResult(startedAt, completedAt, durationMs, errors, warnings);
  }

  /**
   * Evaluates a configuration and produces its diagnostics.
   *
   * It holds all business rules for technical readiness and returns the
   * blocking errors and non-blocking warnings to report.
   *
   * @param configuration - The configuration to validate, if present.
   * @returns The errors and warnings produced by the evaluation.
   */
  private validate(configuration: TechnicalConfiguration | null): {
    errors: AgentDiagnostic[];
    warnings: AgentDiagnostic[];
  } {
    if (configuration === null) {
      return {
        errors: [
          {
            code: 'TECH_CONFIGURATION_NOT_FOUND',
            message: 'Technical configuration could not be found.',
          },
        ],
        warnings: [],
      };
    }

    const errors: AgentDiagnostic[] = [];
    const warnings: AgentDiagnostic[] = [];

    if (!configuration.paymentIntegrationEnabled) {
      errors.push({
        code: 'TECH_PAYMENT_INTEGRATION_DISABLED',
        message: 'Payment integration is disabled.',
      });
    }

    if (!configuration.apiCredentialsConfigured) {
      errors.push({
        code: 'TECH_API_CREDENTIALS_MISSING',
        message: 'API credentials are not configured.',
      });
    }

    if (!configuration.webhookEnabled) {
      warnings.push({
        code: 'TECH_WEBHOOK_DISABLED',
        message: 'Webhook is disabled.',
      });
    }

    return { errors, warnings };
  }

  /**
   * Builds the standardized agent result from the diagnostics.
   *
   * The status is derived from the diagnostics: blocking errors fail the
   * agent, otherwise non-blocking warnings report a warning, and the absence
   * of both means success.
   */
  private buildResult(
    startedAt: Date,
    completedAt: Date,
    durationMs: number,
    errors: readonly AgentDiagnostic[],
    warnings: readonly AgentDiagnostic[],
  ): AgentResult {
    const status =
      errors.length > 0
        ? AgentStatus.FAILED
        : warnings.length > 0
          ? AgentStatus.WARNING
          : AgentStatus.SUCCESS;

    return {
      agentId: this.id,
      status,
      startedAt,
      completedAt,
      durationMs,
      warnings,
      errors,
    };
  }
}