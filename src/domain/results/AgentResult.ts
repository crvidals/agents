import type { AgentStatus } from '../enums/AgentStatus.js';

/**
 * A single structured issue reported by an agent during execution.
 *
 * Warnings and errors share this representation so that every diagnostic
 * exposes a stable, machine-readable code and a human-readable explanation.
 */
export interface AgentDiagnostic {
  /**
   * A stable, machine-readable identifier of the issue.
   *
   * It is meant to be referenced programmatically (for example, "TECH-001").
   */
  readonly code: string;

  /** A human-readable explanation of the issue, intended for people. */
  readonly message: string;
}

/**
 * The standardized domain result of a single agent execution.
 *
 * It captures the execution outcome, timing information and any diagnostics
 * so the Workflow Orchestrator can consume the result of any agent without
 * knowing how that agent is implemented internally.
 */
export interface AgentResult {
  /**
   * A stable identifier of the agent that produced the result.
   *
   * It is a plain string (for example, "onboarding") and never references a
   * concrete agent class.
   */
  readonly agentId: string;

  /** The overall execution outcome of the agent. */
  readonly status: AgentStatus;

  /** The moment in time when the agent execution started. */
  readonly startedAt: Date;

  /** The moment in time when the agent execution completed. */
  readonly completedAt: Date;

  /** Total execution duration in milliseconds, representing the elapsed time. */
  readonly durationMs: number;

  /**
   * Non-blocking issues identified during execution.
   *
   * They require attention but do not prevent the workflow from continuing.
   */
  readonly warnings: readonly AgentDiagnostic[];

  /**
   * Blocking or execution issues identified during execution.
   *
   * They represent failures that must be handled by the workflow.
   */
  readonly errors: readonly AgentDiagnostic[];
}