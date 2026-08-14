import { OnboardingAgentImpl } from '../../../src/application/agents/OnboardingAgentImpl.js';
import { AgentStatus } from '../../../src/domain/enums/AgentStatus.js';
import { MerchantStatus } from '../../../src/domain/entities/Merchant.js';
import type { Merchant } from '../../../src/domain/entities/Merchant.js';
import type { WorkflowContext } from '../../../src/domain/entities/WorkflowContext.js';

class FakeMerchantRepository {
  private readonly merchant: Merchant | null;

  readonly findByIdCalls: string[] = [];

  constructor(merchant: Merchant | null) {
    this.merchant = merchant;
  }

  async findById(id: string): Promise<Merchant | null> {
    this.findByIdCalls.push(id);
    return this.merchant;
  }
}

function createMerchant(status: MerchantStatus): Merchant {
  return {
    id: 'merchant-001',
    name: 'Coffee House Santiago',
    legalName: 'Coffee House Santiago SpA',
    status,
    createdAt: new Date('2025-01-15'),
  };
}

function createContext(merchant: Merchant): WorkflowContext {
  return {
    workflowId: 'workflow-001',
    merchant,
    startedAt: new Date(),
  };
}

describe('OnboardingAgentImpl', () => {
  describe('when the merchant is ACTIVE', () => {
    it('returns SUCCESS with no diagnostics', async () => {
      const repository = new FakeMerchantRepository(createMerchant(MerchantStatus.ACTIVE));
      const agent = new OnboardingAgentImpl(repository);

      const result = await agent.execute(createContext(createMerchant(MerchantStatus.ACTIVE)));

      expect(result.status).toBe(AgentStatus.SUCCESS);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual([]);
      expect(result.agentId).toBe('onboarding');
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
    });
  });

  describe('when the merchant is not found', () => {
    it('returns FAILED with ONBOARDING_MERCHANT_NOT_FOUND', async () => {
      const repository = new FakeMerchantRepository(null);
      const agent = new OnboardingAgentImpl(repository);

      const result = await agent.execute(createContext(createMerchant(MerchantStatus.ACTIVE)));

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'ONBOARDING_MERCHANT_NOT_FOUND' }),
      );
      expect(result.warnings).toEqual([]);
    });
  });

  describe('when the merchant is INACTIVE', () => {
    it('returns FAILED with ONBOARDING_MERCHANT_INACTIVE', async () => {
      const repository = new FakeMerchantRepository(createMerchant(MerchantStatus.INACTIVE));
      const agent = new OnboardingAgentImpl(repository);

      const result = await agent.execute(createContext(createMerchant(MerchantStatus.INACTIVE)));

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(result.errors).toContainEqual(
        expect.objectContaining({ code: 'ONBOARDING_MERCHANT_INACTIVE' }),
      );
      expect(result.warnings).toEqual([]);
    });
  });

  describe('merchant id lookup', () => {
    it('requests the repository using context.merchant.id', async () => {
      const merchant = createMerchant(MerchantStatus.ACTIVE);
      const repository = new FakeMerchantRepository(merchant);
      const agent = new OnboardingAgentImpl(repository);

      await agent.execute(createContext(merchant));

      expect(repository.findByIdCalls).toEqual([merchant.id]);
    });
  });

  describe('result timing', () => {
    it('reports startedAt and completedAt as dates with a non-negative duration', async () => {
      const repository = new FakeMerchantRepository(createMerchant(MerchantStatus.ACTIVE));
      const agent = new OnboardingAgentImpl(repository);

      const result = await agent.execute(createContext(createMerchant(MerchantStatus.ACTIVE)));

      expect(result.startedAt).toBeInstanceOf(Date);
      expect(result.completedAt).toBeInstanceOf(Date);
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
    });
  });
});
