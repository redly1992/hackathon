import { AgentContext, AgentResult } from './types.js';

/**
 * Base Agent class - all agents extend this
 */
export abstract class Agent<TInput = any, TOutput = any> {
  protected context: AgentContext;
  
  constructor(context: AgentContext) {
    this.context = context;
  }
  
  abstract get name(): string;
  
  abstract execute(input: TInput): Promise<AgentResult<TOutput>>;
  
  protected log(message: string): void {
    if (this.context.verbose) {
      console.log(`[${this.name}] ${message}`);
    }
  }
  
  protected logError(message: string): void {
    console.error(`[${this.name}] ERROR: ${message}`);
  }
}

/**
 * Agent Registry for extensibility
 */
export class AgentRegistry {
  private agents: Map<string, new (context: AgentContext) => Agent> = new Map();
  
  register(name: string, agentClass: new (context: AgentContext) => Agent): void {
    this.agents.set(name, agentClass);
  }
  
  get(name: string): (new (context: AgentContext) => Agent) | undefined {
    return this.agents.get(name);
  }
  
  create(name: string, context: AgentContext): Agent | null {
    const AgentClass = this.agents.get(name);
    if (!AgentClass) {
      return null;
    }
    return new AgentClass(context);
  }
  
  listAgents(): string[] {
    return Array.from(this.agents.keys());
  }
}

// Global registry instance
export const agentRegistry = new AgentRegistry();
