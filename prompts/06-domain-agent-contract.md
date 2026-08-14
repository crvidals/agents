You are a Principal Software Engineer and Software Architect.

We are implementing the Domain Layer of the AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Contract First Development
- Dependency Inversion
- Composition over inheritance
- Result Pattern
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/domain/interfaces/Agent.ts

Do not create any other file.

Do not modify existing files.

==================================================
DOMAIN CONTEXT
==================================================

AGIL executes multiple specialized agents.

Examples:

- Onboarding Agent
- Catalog Agent
- Technical Configuration Agent
- Testing Agent
- Reporting Agent

Every agent participates in the same workflow and therefore must expose a common contract.

The Orchestrator depends ONLY on this contract.

==================================================
RESPONSIBILITY
==================================================

The Agent interface defines the minimum behavior required by every business agent.

It is NOT responsible for:

- orchestration
- logging
- persistence
- HTTP
- retries
- metrics
- validation
- dependency injection

==================================================
REQUIRED MEMBERS
==================================================

readonly id: string

Represents a stable identifier.

Examples:

onboarding

catalog

technical-configuration

--------------------------------------------

readonly name: string

Human readable name.

Example:

"Onboarding Agent"

--------------------------------------------

execute()

Signature:

execute(
    context: WorkflowContext
): Promise<AgentResult>

Use the existing domain contracts.

Do NOT redefine them.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

WorkflowContext

AgentResult

Do not depend on:

Express

Infrastructure

Repositories

Logger

Database

Configuration

==================================================
DESIGN CONSTRAINTS
==================================================

Do not create:

abstract classes

base classes

AgentFactory

AgentBuilder

AgentRegistry

decorators

default implementations

helper functions

generic interfaces

Only define the contract.

==================================================
TYPE SAFETY
==================================================

Strict typing.

No any.

No unknown.

No inheritance.

No overloads.

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

What an Agent represents.

Why execute() receives WorkflowContext.

Why execute() returns AgentResult.

==================================================
VALIDATION
==================================================

After implementation:

Verify imports.

Verify no implementations exist.

Verify execute() returns Promise<AgentResult>.

Verify readonly properties.

Run TypeScript validation.

==================================================
STOP CONDITION
==================================================

Stop after creating Agent.ts.

Do not implement agents.

Do not create orchestrator.

Do not create mocks.

Do not create tests.

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript result

Issues found