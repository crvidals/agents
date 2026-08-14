You are a Principal Software Architect.

Create the final design document for the AGIL Workflow Orchestrator technical exercise.

Write the document to:

docs/architecture.md

The document must be concise, professional and suitable for presenting to a technical interviewer. Target approximately 1-2 pages.

Context:

AGIL wants to automate the manual actions performed by commercial teams between a merchant completing its initial configuration and reaching a stable order volume.

The proposed architecture uses 5 specialized agents coordinated by a Workflow Orchestrator:

1. Onboarding Agent
   - Validates that the merchant setup is complete.
   - Checks merchant identity, status and required onboarding information.

2. Catalog Agent
   - Reviews the quality and completeness of the merchant menu/catalog.
   - Checks products, prices, availability, categories and required information.

3. Technical Configuration Agent
   - Verifies technical integrations.
   - Checks payment integration, webhooks and API credentials.

4. Testing Agent
   - Executes a simulated end-to-end order.
   - Validates the critical flow from order creation through the configured integrations.

5. Reporting Agent
   - Aggregates the results of previous agents.
   - Generates a concise status summary and actionable recommendations.

The Workflow Orchestrator coordinates the agents sequentially.

Explain:

- Overall architecture and responsibilities.
- How the 5 agents are orchestrated.
- Why agents are separated by business responsibility.
- Tools/data sources each agent would use.
- How SUCCESS, WARNING and FAILED results are handled.
- What happens when an agent fails.
- Why the orchestrator stops on blocking failures but continues after warnings.
- How results are accumulated and propagated.
- Dependency injection and Clean Architecture.
- How mocks are used in the prototype.
- How the architecture could evolve toward real APIs and asynchronous/event-driven execution.

Use the current prototype as evidence where appropriate:

- OnboardingAgentImpl
- TechnicalConfigurationAgentImpl
- WorkflowOrchestrator
- WorkflowContextFactory
- MockMerchantRepository
- MockTechnicalConfigurationRepository

Important:
- Do not claim that Catalog, Testing or Reporting agents are implemented.
- Clearly distinguish the 2-agent prototype from the proposed 5-agent production architecture.
- Do not modify source code.
- Do not add unnecessary documentation.
- Keep the document focused on architectural reasoning and trade-offs.