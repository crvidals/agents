import type { Request, Response } from 'express';
import type { WorkflowContext } from '../../domain/entities/WorkflowContext.js';
import type { Merchant } from '../../domain/entities/Merchant.js';
import { MerchantStatus } from '../../domain/entities/Merchant.js';
import type { Agent } from '../../domain/interfaces/Agent.js';
import type { AgentResult } from '../../domain/results/AgentResult.js';
import { WorkflowContextFactory } from '../../application/factories/WorkflowContextFactory.js';

const MAX_MESSAGE_LENGTH = 200;
const DEFAULT_MERCHANT_ID = 'merchant-001';
const DEFAULT_AGENT_KEY = 'agent1';

/** A selectable agent exposed through the chat endpoint. */
export interface ChatAgentOption {
  /** Identifier used by the client, for example "agent1". */
  readonly key: string;
  /** The agent to execute. */
  readonly agent: Agent;
  /** Human-readable label shown to the user. */
  readonly label: string;
}

class ChatValidationError extends Error {}

/**
 * Bridges HTTP chat requests with the existing business agents.
 *
 * It validates the incoming payload, selects the requested agent, builds a
 * minimal WorkflowContext and returns a readable summary of the AgentResult.
 * No business logic is added: the agents decide their own outcome.
 */
export class ChatController {
  private readonly agents: readonly ChatAgentOption[];

  constructor(agents: readonly ChatAgentOption[]) {
    this.agents = agents;
  }

  async handle(req: Request, res: Response): Promise<void> {
    try {
      const body = (req.body ?? {}) as { message?: unknown; agent?: unknown };
      const message = this.validateMessage(body.message);
      const option = this.selectAgent(body.agent);

      const context = this.createContext(message);
      const result = await option.agent.execute(context);

      res.json({ success: true, response: this.formatResult(option, message, result) });
    } catch (error) {
      if (error instanceof ChatValidationError) {
        res.status(400).json({ success: false, error: error.message });
        return;
      }

      res.status(500).json({ success: false, error: 'Internal server error.' });
    }
  }

  private validateMessage(raw: unknown): string {
    if (typeof raw !== 'string') {
      throw new ChatValidationError('The "message" field is required and must be a string.');
    }

    if (raw.length > MAX_MESSAGE_LENGTH) {
      throw new ChatValidationError(
        `The "message" field must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
      );
    }

    return raw;
  }

  private selectAgent(raw: unknown): ChatAgentOption {
    const key = raw === undefined || raw === null ? DEFAULT_AGENT_KEY : String(raw);
    const option = this.agents.find((candidate) => candidate.key === key);

    if (option === undefined) {
      throw new ChatValidationError(
        `Unknown agent "${key}". Valid options: ${this.agents
          .map((candidate) => candidate.key)
          .join(', ')}.`,
      );
    }

    return option;
  }

  private createContext(merchantId: string): WorkflowContext {
    const trimmed = merchantId.trim();
    const resolvedId = trimmed === '' ? DEFAULT_MERCHANT_ID : trimmed;

    const merchant: Merchant = {
      id: resolvedId,
      name: resolvedId,
      legalName: resolvedId,
      status: MerchantStatus.ACTIVE,
      createdAt: new Date(),
    };

    return WorkflowContextFactory.create(merchant);
  }

  private formatResult(option: ChatAgentOption, message: string, result: AgentResult): string {
    const merchantId = message.trim() === '' ? DEFAULT_MERCHANT_ID : message.trim();
    const lines: string[] = [`${option.label} -> ${result.status}`, `Merchant evaluated: ${merchantId}`];

    for (const error of result.errors) {
      lines.push(`ERROR [${error.code}]: ${error.message}`);
    }

    for (const warning of result.warnings) {
      lines.push(`WARNING [${warning.code}]: ${warning.message}`);
    }

    if (result.errors.length === 0 && result.warnings.length === 0) {
      lines.push('No issues found.');
    }

    return lines.join('\n');
  }
}