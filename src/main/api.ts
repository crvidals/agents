import { createApp } from '../interfaces/http/app.js';
import type { ChatAgentOption } from '../interfaces/http/chat.controller.js';
import { OnboardingAgentImpl } from '../application/agents/OnboardingAgentImpl.js';
import { TechnicalConfigurationAgentImpl } from '../application/agents/TechnicalConfigurationAgentImpl.js';
import { MockMerchantRepository } from '../infrastructure/mocks/MockMerchantRepository.js';
import { MockTechnicalConfigurationRepository } from '../infrastructure/mocks/MockTechnicalConfigurationRepository.js';

const port = Number(process.env.PORT ?? 3000);

const agentOptions: readonly ChatAgentOption[] = [
  {
    key: 'agent1',
    label: 'Agent 1 (Onboarding)',
    agent: new OnboardingAgentImpl(new MockMerchantRepository()),
  },
  {
    key: 'agent2',
    label: 'Agent 2 (Technical Configuration)',
    agent: new TechnicalConfigurationAgentImpl(new MockTechnicalConfigurationRepository()),
  },
];

const app = createApp(agentOptions);

app.listen(port, () => {
  console.log(`AI Agent Playground listening on http://localhost:${port}`);
});