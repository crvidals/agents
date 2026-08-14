import { MockMerchantRepository } from '../infrastructure/mocks/MockMerchantRepository.js';
import { MockTechnicalConfigurationRepository } from '../infrastructure/mocks/MockTechnicalConfigurationRepository.js';
import { WorkflowContextFactory } from '../application/factories/WorkflowContextFactory.js';
import { WorkflowOrchestrator } from '../application/orchestrator/WorkflowOrchestrator.js';
import { OnboardingAgentImpl } from '../application/agents/OnboardingAgentImpl.js';
import { TechnicalConfigurationAgentImpl } from '../application/agents/TechnicalConfigurationAgentImpl.js';

/**
 * Composition Root of the AGIL workflow prototype.
 *
 * It wires together all dependencies for the demo. It contains no business
 * logic: dependency injection belongs here and nowhere else.
 */
export async function runWorkflow(): Promise<void> {
  const merchantRepository = new MockMerchantRepository();
  const technicalConfigurationRepository = new MockTechnicalConfigurationRepository();

  const merchant = await merchantRepository.findById('merchant-001');

  if (merchant === null) {
    throw new Error('Merchant not found');
  }

  const context = WorkflowContextFactory.create(merchant);

  const onboardingAgent = new OnboardingAgentImpl(merchantRepository);
  const technicalConfigurationAgent = new TechnicalConfigurationAgentImpl(
    technicalConfigurationRepository,
  );

  const orchestrator = new WorkflowOrchestrator([onboardingAgent, technicalConfigurationAgent]);

  const result = await orchestrator.execute(context);

  console.dir(result, { depth: null });
}