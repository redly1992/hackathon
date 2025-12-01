/**
 * Base types for the spec-kit AI toolkit
 */

export interface AgentContext {
  workDir: string;
  verbose: boolean;
  mcpEnabled?: boolean;
}

export interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  logs?: string[];
}

export interface TestSpec {
  name: string;
  url: string;
  description?: string;
  type: 'common' | 'custom';
  steps: TestStep[];
}

export interface TestStep {
  action: string;
  selector?: string;
  value?: string;
  assertion?: string;
  description?: string;
}

export interface GeneratedTest {
  spec: TestSpec;
  filePath: string;
  code: string;
}

export interface TestResult {
  spec: TestSpec;
  filePath: string;
  passed: boolean;
  error?: string;
  duration?: number;
}

export interface Task {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  agent?: string;
  startTime?: number;
  endTime?: number;
  result?: any;
  error?: string;
}
