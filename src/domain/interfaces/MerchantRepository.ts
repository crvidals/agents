import type { Merchant } from '../entities/Merchant.js';

/**
 * Defines the contract that a merchant datasource must expose.
 *
 * It decouples the application layer from any concrete repository, so agents
 * depend only on this abstraction and can be tested or evolved without
 * infrastructure concerns.
 */
export interface MerchantRepository {
  /**
   * Finds a merchant by its stable identifier.
   *
   * @param id - The merchant identifier to look up.
   * @returns The matching merchant, or `null` when it does not exist.
   */
  findById(id: string): Promise<Merchant | null>;
}