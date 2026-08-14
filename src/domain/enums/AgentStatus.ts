/**
 * Represents the standardized outcome of a single agent execution within the AGIL workflow.
 *
 * The status describes the result of the agent evaluation, not the HTTP status of an API.
 * It is intentionally generic so that every agent (Onboarding, Catalog, Technical
 * Configuration, Testing, Reporting) can report its outcome through the same domain contract.
 */
export enum AgentStatus {
  /**
   * The agent completed its evaluation and found no blocking issues.
   */
  SUCCESS = 'SUCCESS',

  /**
   * The agent completed its evaluation but identified issues that require attention
   * and do not necessarily prevent the workflow from continuing.
   */
  WARNING = 'WARNING',

  /**
   * The agent could not successfully complete its evaluation or encountered a blocking failure.
   */
  FAILED = 'FAILED',
}