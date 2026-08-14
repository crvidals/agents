import { WorkflowContextFactory } from '../../../src/application/factories/WorkflowContextFactory.js';
import { MerchantStatus } from '../../../src/domain/entities/Merchant.js';
import type { Merchant } from '../../../src/domain/entities/Merchant.js';

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function createMerchant(): Merchant {
  return {
    id: 'merchant-001',
    name: 'Coffee House Santiago',
    legalName: 'Coffee House Santiago SpA',
    status: MerchantStatus.ACTIVE,
    createdAt: new Date('2025-01-15'),
  };
}

describe('WorkflowContextFactory', () => {
  describe('create', () => {
    it('creates a WorkflowContext with workflowId, merchant and startedAt', () => {
      const merchant = createMerchant();

      const context = WorkflowContextFactory.create(merchant);

      expect(context).toHaveProperty('workflowId');
      expect(context.merchant).toBeDefined();
      expect(context.startedAt).toBeDefined();
    });

    it('preserves the exact merchant instance passed to create()', () => {
      const merchant = createMerchant();

      const context = WorkflowContextFactory.create(merchant);

      expect(context.merchant).toBe(merchant);
    });

    it('generates a non-empty workflowId in UUID v4 format', () => {
      const context = WorkflowContextFactory.create(createMerchant());

      expect(typeof context.workflowId).toBe('string');
      expect(context.workflowId).not.toHaveLength(0);
      expect(context.workflowId).toMatch(UUID_V4_PATTERN);
    });

    it('generates unique workflowIds for each context', () => {
      const merchant = createMerchant();

      const first = WorkflowContextFactory.create(merchant);
      const second = WorkflowContextFactory.create(merchant);

      expect(first.workflowId).not.toBe(second.workflowId);
      expect(first.workflowId).toMatch(UUID_V4_PATTERN);
      expect(second.workflowId).toMatch(UUID_V4_PATTERN);
    });

    it('sets startedAt to a valid Date timestamp', () => {
      const context = WorkflowContextFactory.create(createMerchant());

      expect(context.startedAt).toBeInstanceOf(Date);
      expect(context.startedAt.getTime()).toBeGreaterThan(0);
    });

    it('does not add workflow-result fields to the context', () => {
      const context = WorkflowContextFactory.create(createMerchant());

      expect(context).not.toHaveProperty('status');
      expect(context).not.toHaveProperty('agentResults');
      expect(context).not.toHaveProperty('completedAt');
      expect(context).not.toHaveProperty('durationMs');
      expect(Object.keys(context).sort()).toEqual(['merchant', 'startedAt', 'workflowId']);
    });

    it('does not mutate the merchant object', () => {
      const merchant = createMerchant();
      const snapshot = {
        id: merchant.id,
        name: merchant.name,
        legalName: merchant.legalName,
        status: merchant.status,
        createdAt: merchant.createdAt,
      };

      WorkflowContextFactory.create(merchant);

      expect(merchant).toEqual(snapshot);
      expect(merchant).toStrictEqual(snapshot);
    });

    it('gives each context its own workflowId and startedAt instance', () => {
      const merchant = createMerchant();

      const first = WorkflowContextFactory.create(merchant);
      const second = WorkflowContextFactory.create(merchant);

      expect(first.workflowId).not.toBe(second.workflowId);
      expect(first.startedAt).not.toBe(second.startedAt);
      expect(first.merchant).toBe(second.merchant);
    });
  });
});