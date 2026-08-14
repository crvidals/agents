import type { Merchant } from '../../domain/entities/Merchant.js';
import { MerchantStatus } from '../../domain/entities/Merchant.js';
import type { MerchantRepository } from '../../domain/interfaces/MerchantRepository.js';

/**
 * Simulates a merchant datasource for the workflow demo.
 *
 * It returns a single fictional merchant and performs no real persistence,
 * validation or I/O. It is meant to be replaced by a real repository backed
 * by a database without affecting consumers.
 */
export class MockMerchantRepository implements MerchantRepository {
  /**
   * Finds a merchant by its stable identifier.
   *
   * @param id - The merchant identifier to look up.
   * @returns The fictional merchant when `id` equals `merchant-001`,
   *   otherwise `null`.
   */
  async findById(id: string): Promise<Merchant | null> {
    if (id !== 'merchant-001') {
      return null;
    }

    return {
      id: 'merchant-001',
      name: 'Coffee House Santiago',
      legalName: 'Coffee House Santiago SpA',
      status: MerchantStatus.ACTIVE,
      createdAt: new Date('2025-01-15'),
    };
  }
}