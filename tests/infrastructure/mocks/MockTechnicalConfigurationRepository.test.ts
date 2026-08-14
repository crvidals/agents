import { MockTechnicalConfigurationRepository } from '../../../src/infrastructure/mocks/MockTechnicalConfigurationRepository.js';

describe('MockTechnicalConfigurationRepository', () => {
  const repository = new MockTechnicalConfigurationRepository();

  describe('findByMerchantId', () => {
    it('returns the expected configuration for the known merchant', async () => {
      const result = await repository.findByMerchantId('merchant-001');

      expect(result).not.toBeNull();
      expect(result?.merchantId).toBe('merchant-001');
      expect(result?.paymentIntegrationEnabled).toBe(true);
      expect(result?.webhookEnabled).toBe(false);
      expect(result?.apiCredentialsConfigured).toBe(true);
    });

    it('returns the exact expected configuration object for merchant-001', async () => {
      const result = await repository.findByMerchantId('merchant-001');

      expect(result).toStrictEqual({
        merchantId: 'merchant-001',
        paymentIntegrationEnabled: true,
        webhookEnabled: false,
        apiCredentialsConfigured: true,
      });
    });

    it('returns null for an unknown merchant', async () => {
      const result = await repository.findByMerchantId('merchant-999');

      expect(result).toBeNull();
    });

    it('returns null for an empty merchant identifier', async () => {
      const result = await repository.findByMerchantId('');

      expect(result).toBeNull();
    });

    it.each(['merchant-002', 'unknown', 'test-merchant'])(
      'returns null for the unknown identifier "%s"',
      async (merchantId) => {
        const result = await repository.findByMerchantId(merchantId);

        expect(result).toBeNull();
      },
    );

    it('returns a valid configuration on every repeated call', async () => {
      const first = await repository.findByMerchantId('merchant-001');
      const second = await repository.findByMerchantId('merchant-001');

      expect(first).toStrictEqual({
        merchantId: 'merchant-001',
        paymentIntegrationEnabled: true,
        webhookEnabled: false,
        apiCredentialsConfigured: true,
      });
      expect(second).toStrictEqual({
        merchantId: 'merchant-001',
        paymentIntegrationEnabled: true,
        webhookEnabled: false,
        apiCredentialsConfigured: true,
      });
    });
  });
});