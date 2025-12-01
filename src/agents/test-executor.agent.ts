import { exec } from 'child_process';
import { promisify } from 'util';
import { Agent } from '../agent.js';
import { AgentResult, GeneratedTest, TestResult } from '../types.js';

const execAsync = promisify(exec);

/**
 * Executes Playwright tests and collects results
 */
export class TestExecutorAgent extends Agent<GeneratedTest, TestResult> {
  get name(): string {
    return 'TestExecutor';
  }
  
  async execute(input: GeneratedTest): Promise<AgentResult<TestResult>> {
    try {
      this.log(`Executing test: ${input.spec.name}`);
      
      const startTime = Date.now();
      
      // Run Playwright test
      const command = this.context.mcpEnabled
        ? this.buildMCPCommand(input.filePath)
        : this.buildPlaywrightCommand(input.filePath);
      
      this.log(`Running: ${command}`);
      
      try {
        const { stdout, stderr } = await execAsync(command, {
          cwd: this.context.workDir
        });
        
        const duration = Date.now() - startTime;
        
        this.log(`Test passed in ${duration}ms`);
        
        return {
          success: true,
          data: {
            spec: input.spec,
            filePath: input.filePath,
            passed: true,
            duration
          },
          logs: [stdout, stderr].filter(Boolean)
        };
      } catch (execError: any) {
        const duration = Date.now() - startTime;
        
        this.log(`Test failed in ${duration}ms`);
        
        return {
          success: true, // Execution succeeded, test failed
          data: {
            spec: input.spec,
            filePath: input.filePath,
            passed: false,
            error: execError.message,
            duration
          },
          logs: [execError.stdout, execError.stderr].filter(Boolean)
        };
      }
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private buildPlaywrightCommand(testPath: string): string {
    return `npx playwright test "${testPath}"`;
  }
  
  private buildMCPCommand(testPath: string): string {
    // If MCP Playwright server is available, use it
    // For now, fall back to regular Playwright
    // TODO: Integrate with MCP server when available
    return this.buildPlaywrightCommand(testPath);
  }
}
