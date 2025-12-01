import { Agent, agentRegistry } from '../agent.js';
import { AgentResult, Task, AgentContext } from '../types.js';
import { MarkdownParserAgent } from './markdown-parser.agent.js';
import { TestGeneratorAgent } from './test-generator.agent.js';
import { TestExecutorAgent } from './test-executor.agent.js';
import { TestValidatorAgent } from './test-validator.agent.js';
import { readdir } from 'fs/promises';
import { join } from 'path';

interface OrchestratorInput {
  specDir: string;
  maxRetries?: number;
}

interface OrchestratorOutput {
  tasks: Task[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
}

/**
 * Orchestrates the entire test workflow and tracks task execution
 */
export class OrchestratorAgent extends Agent<OrchestratorInput, OrchestratorOutput> {
  private tasks: Task[] = [];
  private taskIdCounter = 0;
  
  get name(): string {
    return 'Orchestrator';
  }
  
  async execute(input: OrchestratorInput): Promise<AgentResult<OrchestratorOutput>> {
    try {
      this.log('Starting test orchestration workflow');
      
      const maxRetries = input.maxRetries || 2;
      const specFiles = await this.discoverSpecs(input.specDir);
      
      this.log(`Found ${specFiles.length} spec files`);
      
      let totalTests = 0;
      let passedTests = 0;
      let failedTests = 0;
      
      // Initialize agents
      const parserAgent = new MarkdownParserAgent(this.context);
      const generatorAgent = new TestGeneratorAgent(this.context);
      const executorAgent = new TestExecutorAgent(this.context);
      const validatorAgent = new TestValidatorAgent(this.context);
      
      // Process each spec file
      for (const specFile of specFiles) {
        this.log(`\n=== Processing: ${specFile} ===`);
        
        // Task 1: Parse markdown
        const parseTask = this.createTask('Parse Spec', 'MarkdownParser');
        const parseResult = await this.runTask(parseTask, () =>
          parserAgent.execute({ filePath: specFile })
        );
        
        if (!parseResult.success || !parseResult.data) {
          this.log(`Skipping ${specFile} - parse failed`);
          continue;
        }
        
        const spec = parseResult.data;
        totalTests++;
        
        // Task 2: Generate test
        const genTask = this.createTask(`Generate Test: ${spec.name}`, 'TestGenerator');
        const genResult = await this.runTask(genTask, () =>
          generatorAgent.execute(spec)
        );
        
        if (!genResult.success || !genResult.data) {
          this.log(`Skipping ${spec.name} - generation failed`);
          failedTests++;
          continue;
        }
        
        const generatedTest = genResult.data;
        let testPassed = false;
        let retryCount = 0;
        
        // Retry loop with auto-fix
        while (!testPassed && retryCount <= maxRetries) {
          const attempt = retryCount === 0 ? '' : ` (Retry ${retryCount})`;
          
          // Task 3: Execute test
          const execTask = this.createTask(`Execute Test: ${spec.name}${attempt}`, 'TestExecutor');
          const execResult = await this.runTask(execTask, () =>
            executorAgent.execute(generatedTest)
          );
          
          if (!execResult.success || !execResult.data) {
            this.log(`Test execution error for ${spec.name}`);
            failedTests++;
            break;
          }
          
          const testResult = execResult.data;
          
          if (testResult.passed) {
            testPassed = true;
            passedTests++;
            this.log(`✓ Test passed: ${spec.name}`);
            break;
          }
          
          // Task 4: Validate and auto-fix
          if (retryCount < maxRetries) {
            const valTask = this.createTask(`Validate & Fix: ${spec.name}`, 'TestValidator');
            const valResult = await this.runTask(valTask, () =>
              validatorAgent.execute(testResult)
            );
            
            if (valResult.success && valResult.data?.fixed) {
              this.log(`Applied auto-fix, retrying...`);
              retryCount++;
            } else {
              this.log(`No fix available`);
              break;
            }
          } else {
            this.log(`✗ Test failed after ${maxRetries} retries: ${spec.name}`);
            failedTests++;
            break;
          }
          
          retryCount++;
        }
      }
      
      this.log('\n=== Test Summary ===');
      this.log(`Total: ${totalTests}, Passed: ${passedTests}, Failed: ${failedTests}`);
      
      return {
        success: true,
        data: {
          tasks: this.tasks,
          totalTests,
          passedTests,
          failedTests
        }
      };
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private async discoverSpecs(specDir: string): Promise<string[]> {
    try {
      const files = await readdir(specDir);
      return files
        .filter(f => f.endsWith('.md'))
        .map(f => join(specDir, f));
    } catch (error) {
      this.log(`Spec directory not found: ${specDir}`);
      return [];
    }
  }
  
  private createTask(name: string, agent: string): Task {
    const task: Task = {
      id: `task-${++this.taskIdCounter}`,
      name,
      agent,
      status: 'pending'
    };
    this.tasks.push(task);
    return task;
  }
  
  private async runTask<T>(task: Task, fn: () => Promise<T>): Promise<T> {
    task.status = 'running';
    task.startTime = Date.now();
    
    this.log(`[${task.id}] Running: ${task.name}`);
    
    try {
      const result = await fn();
      task.status = 'completed';
      task.endTime = Date.now();
      task.result = result;
      return result;
    } catch (error: any) {
      task.status = 'failed';
      task.endTime = Date.now();
      task.error = error.message;
      throw error;
    }
  }
  
  /**
   * Get current task execution status
   */
  getTasks(): Task[] {
    return this.tasks;
  }
  
  /**
   * Get tasks by status
   */
  getTasksByStatus(status: Task['status']): Task[] {
    return this.tasks.filter(t => t.status === status);
  }
}
