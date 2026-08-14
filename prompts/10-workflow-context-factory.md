You are a Principal Software Engineer and Software Architect.

We are implementing the Application Layer of the AGIL Workflow Orchestrator.

The project follows:

- Clean Architecture
- SOLID
- Factory Pattern
- Result Pattern
- Dependency Injection
- ES Modules
- TypeScript 5.9

==================================================
TASK
==================================================

Create ONLY:

src/application/factories/WorkflowContextFactory.ts

Do NOT modify any existing files.

==================================================
PURPOSE
==================================================

The purpose of this factory is to centralize the creation of
WorkflowContext instances.

The rest of the application must never manually construct
WorkflowContext objects.

This keeps the creation logic in a single place and makes the
workflow easier to evolve.

==================================================
DEPENDENCIES
==================================================

Import ONLY:

WorkflowContext

Merchant

==================================================
PUBLIC API
==================================================

Expose one public static method:

create(merchant: Merchant): WorkflowContext

==================================================
WORKFLOW ID
==================================================

Generate a unique workflow identifier.

Do NOT use external libraries.

Use only:

crypto.randomUUID()

==================================================
CREATION DATE
==================================================

Set:

startedAt = new Date()

==================================================
STATUS
==================================================

Do NOT calculate any workflow status.

The factory is responsible ONLY for object creation.

==================================================
IMPLEMENTATION
==================================================

Keep the implementation simple.

No inheritance.

No builders.

No singleton.

No dependency injection.

One factory class only.

==================================================
FORBIDDEN
==================================================

Do NOT use:

Express

Repositories

Logger

Database

Configuration

Environment variables

HTTP

Console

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

Purpose of the factory.

Why object creation is centralized.

The create() method.

==================================================
VALIDATION
==================================================

Run TypeScript validation.

==================================================
STOP
==================================================

Stop after creating:

WorkflowContextFactory.ts

==================================================
FINAL REPORT
==================================================

Report:

Files created

Files modified

TypeScript validation

Issues found