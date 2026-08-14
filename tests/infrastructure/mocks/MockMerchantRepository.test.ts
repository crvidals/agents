import { MockMerchantRepository } from '../../../src/infrastructure/mocks/MockMerchantRepository.js';
import { MerchantStatus } from '../../../src/domain/entities/Merchant.js';

describe('MockMerchantRepository', () => {
  const repository = new MockMerchantRepository();

  describe('findById', () => {
    it('returns the expected merchant for the known identifier', async () => {
      const result = await repository.findById('merchant-001');

      expect(result).not.toBeNull();
      expect(result?.id).toBe('merchant-001');
      expect(result?.name).toBe('Coffee House Santiago');
      expect(result?.legalName).toBe('Coffee House Santiago SpA');
      expect(result?.status).toBe(MerchantStatus.ACTIVE);
      expect(result?.createdAt).toBeInstanceOf(Date);
    });

    it('returns the exact expected merchant for merchant-001', async () => {
      const result = await repository.findById('merchant-001');

      expect(result).toStrictEqual({
        id: 'merchant-001',
        name: 'Coffee House Santiago',
        legalName: 'Coffee House Santiago SpA',
        status: MerchantStatus.ACTIVE,
        createdAt: new Date('2025-01-15'),
      });
    });

    it('returns null for an unknown merchant', async () => {
      const result = await repository.findById('merchant-999');

      expect(result).toBeNull();
    });

    it('returns null for an empty identifier', async () => {
      const result = await repository.findById('');

      expect(result).toBeNull();
    });

    it.each(['merchant-002', 'unknown', 'test-merchant'])(
      'returns null for the unknown identifier "%s"',
      async (id) => {
        const result = await repository.findById(id);

        expect(result).toBeNull();
      },
    );

    it('returns the exact merchant object structure for merchant-001', async () => {
      const result = await repository.findById('merchant-001');

      expect(result).toStrictEqual({
        id: 'merchant-001',
        name: 'Coffee House Santiago',
        legalName: 'Coffee House Santiago SpA',
        status: MerchantStatus.ACTIVE,
        createdAt: new Date('2025-01-15'),
      });
    });

    it('behaves deterministically across repeated calls', async () => {
      const expected = {
        id: 'merchant-001',
        name: 'Coffee House Santiago',
        legalName: 'Coffee House Santiago SpA',
        status: MerchantStatus.ACTIVE,
        createdAt: new Date('2025-01-15'),
      };

      const first = await repository.findById('merchant-001');
      const second = await repository.findById('merchant-001');

      expect(first).toStrictEqual(expected);
      expect(second).toStrictEqual(expected);
    });
  });
});