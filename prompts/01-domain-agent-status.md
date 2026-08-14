You are a Staff Software Engineer and Software Architect.

We are implementing the Domain Layer of the AGIL Agent Workflow Orchestrator.

This project follows:

- Clean Architecture
- SOLID
- Contract First Development
- Dependency Inversion
- Strong typing
- Domain independence
- Separation of concerns

Technical stack:

- Node.js 24
- TypeScript 5.x
- ES Modules

==================================================
TASK
==================================================

Create ONLY:

src/domain/enums/AgentStatus.ts

Do not create any other file.

Do not modify any existing file.

Do not install dependencies.

Do not create tests.

Do not create agents.

Do not create the orchestrator.

Do not create services.

Do not create infrastructure.

Do not create repositories.

Do not create controllers.

Do not create routes.

==================================================
DOMAIN CONTEXT
==================================================

The AGIL workflow contains multiple agents.

Each agent evaluates a specific aspect of a merchant's onboarding process.

Agents must communicate their execution outcome using a standardized domain status.

The complete system will eventually contain:

1. Onboarding Agent
2. Catalog Agent
3. Technical Configuration Agent
4. Testing Agent
5. Reporting Agent

The status must be generic enough to be shared by all agents.

==================================================
REQUIREMENTS
==================================================

Create an AgentStatus enum with exactly these values:

SUCCESS = "SUCCESS"

WARNING = "WARNING"

FAILED = "FAILED"

Do not add additional statuses.

Do not create another status type.

Do not duplicate this enum elsewhere.

==================================================
SEMANTICS
==================================================

SUCCESS:

The agent completed its evaluation and found no blocking issues.

WARNING:

The agent completed its evaluation but identified issues that require attention and do not necessarily prevent the workflow from continuing.

FAILED:

The agent could not successfully complete its evaluation or encountered a blocking failure.

The status represents the outcome of the agent execution, not the HTTP status of an API.

==================================================
ARCHITECTURAL CONSTRAINTS
==================================================

The enum must:

- belong exclusively to the Domain Layer
- have zero external dependencies
- have no infrastructure dependencies
- have no framework dependencies
- not contain business workflow logic
- not contain methods
- not contain mutable state

==================================================
DOCUMENTATION
==================================================

Add concise TSDoc explaining:

- what AgentStatus represents
- the meaning of SUCCESS
- the meaning of WARNING
- the meaning of FAILED

Do not add comments that merely repeat the enum names.

==================================================
IMPLEMENTATION
==================================================

Use a TypeScript string enum.

The expected implementation should be conceptually equivalent to:

enum AgentStatus {
    SUCCESS = 'SUCCESS',
    WARNING = 'WARNING',
    FAILED = 'FAILED',
}

Use the project's existing TypeScript formatting conventions.

==================================================
VALIDATION
==================================================

After implementation:

1. Verify that the file exists.
2. Verify that it contains exactly the three required statuses.
3. Verify that there are no dependencies.
4. Verify that no other files were created.
5. Verify that no unrelated files were modified.
6. Run TypeScript type checking if possible.
7. Report any errors.

Do not modify unrelated files to fix errors.

==================================================
IMPORTANT
==================================================

This is Contract First Development.

Keep this implementation intentionally simple.

Do not introduce additional abstractions.

Do not anticipate infrastructure requirements.

Do not implement any agent behavior.

Do not continue to the next domain contract.

Stop after completing AgentStatus.ts.