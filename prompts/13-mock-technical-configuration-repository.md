You are a Principal Software Engineer.

We are implementing the infrastructure required by the Technical Configuration Agent.

The project follows:

- Clean Architecture
- SOLID
- Repository Pattern
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY the following files:

src/domain/entities/TechnicalConfiguration.ts

src/infrastructure/mocks/MockTechnicalConfigurationRepository.ts

Do NOT modify any existing files.

==================================================
PURPOSE
==================================================

TechnicalConfiguration represents the technical setup of a merchant.

It contains only the information required by the Technical Configuration Agent.

The mock repository simulates a datasource and returns a fictional configuration.

==================================================
DOMAIN ENTITY
==================================================

TechnicalConfiguration must contain:

readonly merchantId: string

readonly paymentIntegrationEnabled: boolean

readonly webhookEnabled: boolean

readonly apiCredentialsConfigured: boolean

Use an interface.

No business logic.

==================================================
MOCK REPOSITORY
==================================================

Create:

MockTechnicalConfigurationRepository

Expose:

async findByMerchantId(
    merchantId: string
): Promise<TechnicalConfiguration | null>

==================================================
MOCK DATA
==================================================

If merchantId == "merchant-001"

Return:

merchantId

merchant-001

paymentIntegrationEnabled

true

webhookEnabled

false

apiCredentialsConfigured

true

Otherwise

Return null

==================================================
IMPLEMENTATION
==================================================

No database.

No filesystem.

No HTTP.

No external APIs.

No environment variables.

Hardcoded fictional data only.

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

==================================================
DOCUMENTATION
==================================================

Document:

Purpose of TechnicalConfiguration.

Purpose of MockTechnicalConfigurationRepository.

findByMerchantId().

==================================================
VALIDATION
==================================================

Run:

npm run typecheck

==================================================
STOP
==================================================

Stop after creating ONLY:

TechnicalConfiguration.ts

MockTechnicalConfigurationRepository.ts

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found