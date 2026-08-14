import type { TechnicalConfiguration } from '../entities/TechnicalConfiguration.js';

/**
 * Defines the contract that a technical configuration datasource must expose.
 *
 * It decouples the application layer from any concrete repository, so agents
 * depend only on this abstraction and can be tested or evolved without
 * infrastructure concerns.
 */
export interface TechnicalConfigurationRepository {
  /**
   * Finds a technical configuration by merchant identifier.
   *
   * @param merchantId - The merchant identifier to look up.
   * @returns The matching configuration, or `null` when it does not exist.
   */
  findByMerchantId(merchantId: string): Promise<TechnicalConfiguration | null>;
}