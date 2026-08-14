You are a Principal Software Engineer.

We are implementing the infrastructure layer of the AGIL Workflow Orchestrator.

Architecture:

- Clean Architecture
- SOLID
- Repository Pattern
- Dependency Injection
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/infrastructure/mocks/MockMerchantRepository.ts

Do not modify existing files.

==================================================
PURPOSE
==================================================

This repository simulates a datasource.

No real database is required.

The repository returns a single fictional merchant used by the workflow demo.

==================================================
MERCHANT DATA
==================================================

Return one Merchant with:

id

merchant-001

name

Coffee House Santiago

legalName

Coffee House Santiago SpA

status

ACTIVE

createdAt

new Date("2025-01-15")

==================================================
RESPONSIBILITY
==================================================

This repository only provides fake data.

It does NOT:

validate merchants

save merchants

update merchants

connect to databases

read files

call APIs

==================================================
API
==================================================

Expose one method:

findById(id: string): Promise<Merchant | null>

If id equals merchant-001

return the merchant.

Otherwise return null.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

Merchant

MerchantStatus

==================================================
DESIGN
==================================================

Simple class.

No inheritance.

No singleton.

No factories.

No static methods.

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

==================================================
DOCUMENTATION
==================================================

Document the class and the public method.

==================================================
VALIDATION
==================================================

Run TypeScript validation.

Stop after creating the repository.

==================================================
FINAL REPORT
==================================================

Files created

Files modified

TypeScript validation

Issues found