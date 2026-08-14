import type { TechnicalConfiguration } from '../../domain/entities/TechnicalConfiguration.js';
import type { TechnicalConfigurationRepository } from '../../domain/interfaces/TechnicalConfigurationRepository.js';

/**
 * Simulates a technical configuration datasource for the workflow prototype.
 *
 * It returns a single fictional configuration for the demo merchant and
 * performs no real persistence, validation or I/O.
 */
export class MockTechnicalConfigurationRepository implements TechnicalConfigurationRepository {
  /**
   * Finds a technical configuration by merchant identifier.
   *
   * @param merchantId - The merchant identifier to look up.
   * @returns The fictional configuration when `merchantId` equals
   *   `merchant-001`, otherwise `null`.
   */
  async findByMerchantId(merchantId: string): Promise<TechnicalConfiguration | null> {
    if (merchantId !== 'merchant-001') {
      return null;
    }

    return {
      merchantId: 'merchant-001',
      paymentIntegrationEnabled: true,
      webhookEnabled: false,
      apiCredentialsConfigured: true,
    };
  }
}