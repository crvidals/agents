import { WorkflowOrchestrator } from '../../../src/application/orchestrator/WorkflowOrchestrator.js';
import type { Agent } from '../../../src/domain/interfaces/Agent.js';
import { MerchantStatus } from '../../../src/domain/entities/Merchant.js';
import type { Merchant } from '../../../src/domain/entities/Merchant.js';
import type { WorkflowContext } from '../../../src/domain/entities/WorkflowContext.js';
import { AgentStatus } from '../../../src/domain/enums/AgentStatus.js';
import type { AgentResult } from '../../../src/domain/results/AgentResult.js';

class FakeAgent implements Agent {
  readonly id: string;
  readonly name: string;

  readonly receivedContexts: WorkflowContext[] = [];

  private readonly result: AgentResult;
  private readonly trace: string[] | undefined;

  constructor(id: string, name: string, result: AgentResult, trace?: string[]) {
    this.id = id;
    this.name = name;
    this.result = result;
    this.trace = trace;
  }

  get callCount(): number {
    return this.receivedContexts.length;
  }

  async execute(context: WorkflowContext): Promise<AgentResult> {
    this.receivedContexts.push(context);
    this.trace?.push(this.id);
    return this.result;
  }
}

function createAgentResult(status: AgentStatus, agentId: string): AgentResult {
  const startedAt = new Date('2025-01-01T00:00:00.000Z');
  const completedAt = new Date('2025-01-01T00:00:00.100Z');

  return {
    agentId,
    status,
    startedAt,
    completedAt,
    durationMs: completedAt.getTime() - startedAt.getTime(),
    warnings: [],
    errors: [],
  };
}

function createMerchant(): Merchant {
  return {
    id: 'merchant-001',
    name: 'Coffee House Santiago',
    legalName: 'Coffee House Santiago SpA',
    status: MerchantStatus.ACTIVE,
    createdAt: new Date('2025-01-15'),
  };
}

function createContext(): WorkflowContext {
  return {
    workflowId: 'workflow-001',
    merchant: createMerchant(),
    startedAt: new Date(),
  };
}

describe('WorkflowOrchestrator', () => {
  describe('with no agents', () => {
    it('returns SUCCESS with an empty agentResults array', async () => {
      const orchestrator = new WorkflowOrchestrator([]);

      const result = await orchestrator.execute(createContext());

      expect(result.status).toBe(AgentStatus.SUCCESS);
      expect(result.agentResults).toEqual([]);
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
      expect(result.startedAt).toBeInstanceOf(Date);
      expect(result.completedAt).toBeInstanceOf(Date);
    });
  });

  describe('with a single successful agent', () => {
    it('executes the agent once and preserves its result', async () => {
      const agentResult = createAgentResult(AgentStatus.SUCCESS, 'agent-a');
      const agent = new FakeAgent('agent-a', 'Agent A', agentResult);
      const orchestrator = new WorkflowOrchestrator([agent]);

      const result = await orchestrator.execute(createContext());

      expect(result.status).toBe(AgentStatus.SUCCESS);
      expect(result.agentResults).toHaveLength(1);
      expect(result.agentResults[0]).toStrictEqual(agentResult);
      expect(agent.callCount).toBe(1);
    });
  });

  describe('with multiple successful agents', () => {
    it('executes all agents sequentially and preserves their order', async () => {
      const trace: string[] = [];
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'), trace);
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.SUCCESS, 'agent-b'), trace);
      const agentC = new FakeAgent('agent-c', 'Agent C', createAgentResult(AgentStatus.SUCCESS, 'agent-c'), trace);
      const orchestrator = new WorkflowOrchestrator([agentA, agentB, agentC]);

      const result = await orchestrator.execute(createContext());

      expect(trace).toEqual(['agent-a', 'agent-b', 'agent-c']);
      expect(result.agentResults.map((agentResult) => agentResult.agentId)).toEqual([
        'agent-a',
        'agent-b',
        'agent-c',
      ]);
      expect(result.status).toBe(AgentStatus.SUCCESS);
    });
  });

  describe('with a warning result', () => {
    it('returns WARNING and keeps executing the remaining agents', async () => {
      const trace: string[] = [];
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.WARNING, 'agent-a'), trace);
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.SUCCESS, 'agent-b'), trace);
      const orchestrator = new WorkflowOrchestrator([agentA, agentB]);

      const result = await orchestrator.execute(createContext());

      expect(result.status).toBe(AgentStatus.WARNING);
      expect(trace).toEqual(['agent-a', 'agent-b']);
      expect(result.agentResults.map((agentResult) => agentResult.agentId)).toEqual([
        'agent-a',
        'agent-b',
      ]);
    });
  });

  describe('with a failed agent', () => {
    it('stops immediately after the failed agent and does not run later agents', async () => {
      const trace: string[] = [];
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'), trace);
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.FAILED, 'agent-b'), trace);
      const agentC = new FakeAgent('agent-c', 'Agent C', createAgentResult(AgentStatus.SUCCESS, 'agent-c'), trace);
      const orchestrator = new WorkflowOrchestrator([agentA, agentB, agentC]);

      const result = await orchestrator.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(trace).toEqual(['agent-a', 'agent-b']);
      expect(agentC.callCount).toBe(0);
      expect(result.agentResults.map((agentResult) => agentResult.agentId)).toEqual([
        'agent-a',
        'agent-b',
      ]);
    });
  });

  describe('when FAILED follows previous warnings', () => {
    it('reports FAILED while preserving the earlier WARNING result', async () => {
      const trace: string[] = [];
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.WARNING, 'agent-a'), trace);
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.FAILED, 'agent-b'), trace);
      const agentC = new FakeAgent('agent-c', 'Agent C', createAgentResult(AgentStatus.SUCCESS, 'agent-c'), trace);
      const orchestrator = new WorkflowOrchestrator([agentA, agentB, agentC]);

      const result = await orchestrator.execute(createContext());

      expect(result.status).toBe(AgentStatus.FAILED);
      expect(trace).toEqual(['agent-a', 'agent-b']);
      expect(agentC.callCount).toBe(0);
      expect(result.agentResults.map((agentResult) => agentResult.agentId)).toEqual([
        'agent-a',
        'agent-b',
      ]);
    });
  });

  describe('when a WARNING is followed by more agents', () => {
    it('executes all agents and reports WARNING as the workflow status', async () => {
      const trace: string[] = [];
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'), trace);
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.WARNING, 'agent-b'), trace);
      const agentC = new FakeAgent('agent-c', 'Agent C', createAgentResult(AgentStatus.SUCCESS, 'agent-c'), trace);
      const orchestrator = new WorkflowOrchestrator([agentA, agentB, agentC]);

      const result = await orchestrator.execute(createContext());

      expect(trace).toEqual(['agent-a', 'agent-b', 'agent-c']);
      expect(result.agentResults).toHaveLength(3);
      expect(result.agentResults.map((agentResult) => agentResult.agentId)).toEqual([
        'agent-a',
        'agent-b',
        'agent-c',
      ]);
      expect(result.status).toBe(AgentStatus.WARNING);
    });
  });

  describe('workflow context sharing', () => {
    it('passes the exact same context object to every executed agent', async () => {
      const context = createContext();
      const agentA = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'));
      const agentB = new FakeAgent('agent-b', 'Agent B', createAgentResult(AgentStatus.SUCCESS, 'agent-b'));
      const orchestrator = new WorkflowOrchestrator([agentA, agentB]);

      await orchestrator.execute(context);

      expect(agentA.receivedContexts[0]).toBe(context);
      expect(agentB.receivedContexts[0]).toBe(context);
    });
  });

  describe('result timing', () => {
    it('reports dates with a non-negative duration and completedAt after startedAt', async () => {
      const agent = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'));
      const orchestrator = new WorkflowOrchestrator([agent]);

      const result = await orchestrator.execute(createContext());

      expect(result.startedAt).toBeInstanceOf(Date);
      expect(result.completedAt).toBeInstanceOf(Date);
      expect(result.durationMs).toBeGreaterThanOrEqual(0);
      expect(result.completedAt.getTime()).toBeGreaterThanOrEqual(result.startedAt.getTime());
    });
  });

  describe('workflow id', () => {
    it('reuses the context workflowId instead of generating a new one', async () => {
      const agent = new FakeAgent('agent-a', 'Agent A', createAgentResult(AgentStatus.SUCCESS, 'agent-a'));
      const orchestrator = new WorkflowOrchestrator([agent]);

      const result = await orchestrator.execute(createContext());

      expect(result.workflowId).toBe('workflow-001');
    });
  });
});