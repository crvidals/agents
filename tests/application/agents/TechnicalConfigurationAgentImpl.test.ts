import { TechnicalConfigurationAgentImpl } from '../../../src/application/agents/TechnicalConfigurationAgentImpl.js';
import { AgentStatus } from '../../../src/domain/enums/AgentStatus.js';
import { MerchantStatus } from '../../../src/domain/entities/Merchant.js';
import type { Merchant } from '../../../src/domain/entities/Merchant.js';
import type { TechnicalConfiguration } from '../../../src/domain/entities/TechnicalConfiguration.js';
import type { WorkflowContext } from '../../../src/domain/entities/WorkflowContext.js';

class FakeTechnicalConfigurationRepository {
  private readonly configuration: TechnicalConfiguration | null;

  readonly findByMerchantIdCalls: string[] = [];

  constructor(configuration: TechnicalConfiguration | null) {
    this.configuration = configuration;
  }

  async findByMerchantId(merchantId: string): Promise<TechnicalConfiguration | null> {
    this.findByMerchantIdCalls.push(merchantId);
    return this.configuration;
  }
}

function createMerchant(): Merchant {
  return {
    id: 'merchant-001',
    name: 'Coffee House Santiago',
    legalName: 'Coffee House Santiago SpA',
    status: MerchantStatus.ACTIVE,
    createdAt: new Date('2025-01-15'),
  };
}

function createContext(): WorkflowContext {
  return {
    workflowId: 'workflow-001',
    merchant: createMerchant(),
    startedAt: new Date(),
  };
}

function createConfiguration(
  options: {
    paymentIntegrationEnabled: boolean;
    webhookEnabled: boolean;
    apiCredentialsConfigured: boolean;
  },
): TechnicalConfiguration {
  return {
    merchantId: 'merchant-001',
    paymentIntegrationEnabled: options.paymentIntegrationEnabled,
    webhookEnabled: options.webhookEnabled,
    apiCredentialsConfigured: options.apiCredentialsConfigured,
  };
}

describe('TechnicalConfigurationAgentImpl', () => {
  describe('when the configuration is fully valid', () => {
    it('returns SUCCESS with no diagnostics', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: true,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.SUCCESS);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual([]);
      expect(result.agentId).toBe('technical-configuration');
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
    });
  });

  describe('when the webhook is disabled', () => {
    it('returns WARNING with TECH_WEBHOOK_DISABLED and does not fail the workflow', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: false,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.WARNING);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toContainEqual(
        expect.objectContaining({ code: 'TECH_WEBHOOK_DISABLED' }),
      );
    });
  });

  describe('when the payment integration is disabled', () => {
    it('returns FAILED with TECH_PAYMENT_INTEGRATION_DISABLED', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: false,
          webhookEnabled: true,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'TECH_PAYMENT_INTEGRATION_DISABLED' }),
      );
    });
  });

  describe('when the API credentials are missing', () => {
    it('returns FAILED with TECH_API_CREDENTIALS_MISSING', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: true,
          apiCredentialsConfigured: false,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'TECH_API_CREDENTIALS_MISSING' }),
      );
    });
  });

  describe('when both payment integration and API credentials are invalid', () => {
    it('preserves both blocking errors', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: false,
          webhookEnabled: true,
          apiCredentialsConfigured: false,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'TECH_PAYMENT_INTEGRATION_DISABLED' }),
      );
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'TECH_API_CREDENTIALS_MISSING' }),
      );
    });
  });

  describe('when the configuration is not found', () => {
    it('returns FAILED with TECH_CONFIGURATION_NOT_FOUND and no warnings', async () => {
      const repository = new FakeTechnicalConfigurationRepository(null);
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'TECH_CONFIGURATION_NOT_FOUND' }),
      );
      expect(result.warnings).toEqual([]);
    });
  });

  describe('merchant id lookup', () => {
    it('requests the repository using context.merchant.id', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: true,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      await agent.execute(createContext());

      expect(repository.findByMerchantIdCalls).toEqual(['merchant-001']);
    });
  });

  describe('result timing', () => {
    it('reports startedAt and completedAt as dates with a non-negative duration', async () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: true,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      const result = await agent.execute(createContext());

      expect(result.startedAt).toBeInstanceOf(Date);
      expect(result.completedAt).toBeInstanceOf(Date);
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
    });
  });

  describe('agent identity', () => {
    it('exposes the stable identifier and human-readable name', () => {
      const repository = new FakeTechnicalConfigurationRepository(
        createConfiguration({
          paymentIntegrationEnabled: true,
          webhookEnabled: true,
          apiCredentialsConfigured: true,
        }),
      );
      const agent = new TechnicalConfigurationAgentImpl(repository);

      expect(agent.id).toBe('technical-configuration');
      expect(agent.name).toBe('Technical Configuration Agent');
    });
  });
});
