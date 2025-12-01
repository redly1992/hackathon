#!/usr/bin/env node

import { Command } from 'commander';
import { resolve } from 'path';
import { OrchestratorAgent } from './agents/orchestrator.agent.js';
import { agentRegistry } from './agent.js';
import { MarkdownParserAgent } from './agents/markdown-parser.agent.js';
import { TestGeneratorAgent } from './agents/test-generator.agent.js';
import { TestExecutorAgent } from './agents/test-executor.agent.js';
import { TestValidatorAgent } from './agents/test-validator.agent.js';

// Register all agents
agentRegistry.register('MarkdownParser', MarkdownParserAgent);
agentRegistry.register('TestGenerator', TestGeneratorAgent);
agentRegistry.register('TestExecutor', TestExecutorAgent);
agentRegistry.register('TestValidator', TestValidatorAgent);
agentRegistry.register('Orchestrator', OrchestratorAgent);

const program = new Command();

program
  .name('spec-kit')
  .description('AI-powered testing toolkit for automated feature testing')
  .version('1.0.0');

program
  .command('run')
  .description('Run tests from markdown specifications')
  .option('-d, --spec-dir <dir>', 'Directory containing spec files', './specs')
  .option('-r, --retries <number>', 'Max retry attempts with auto-fix', '2')
  .option('-v, --verbose', 'Verbose output', false)
  .option('--mcp', 'Use MCP Playwright server', false)
  .action(async (options) => {
    const context = {
      workDir: process.cwd(),
      verbose: options.verbose,
      mcpEnabled: options.mcp
    };
    
    console.log('🚀 Spec-Kit AI - Starting test execution\n');
    
    const orchestrator = new OrchestratorAgent(context);
    const result = await orchestrator.execute({
      specDir: resolve(options.specDir),
      maxRetries: parseInt(options.retries)
    });
    
    if (result.success && result.data) {
      const { totalTests, passedTests, failedTests } = result.data;
      
      console.log('\n📊 Final Results:');
      console.log(`   Total Tests: ${totalTests}`);
      console.log(`   ✓ Passed: ${passedTests}`);
      console.log(`   ✗ Failed: ${failedTests}`);
      console.log(`   Success Rate: ${totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(1) : 0}%`);
      
      if (options.verbose) {
        console.log('\n📋 Task Execution Log:');
        result.data.tasks.forEach(task => {
          const duration = task.endTime && task.startTime 
            ? `${task.endTime - task.startTime}ms` 
            : 'N/A';
          const status = task.status === 'completed' ? '✓' : 
                        task.status === 'failed' ? '✗' : 
                        task.status === 'running' ? '⟳' : '○';
          console.log(`   ${status} [${task.agent}] ${task.name} (${duration})`);
        });
      }
      
      process.exit(failedTests > 0 ? 1 : 0);
    } else {
      console.error('❌ Orchestration failed:', result.error);
      process.exit(1);
    }
  });

program
  .command('parse <specFile>')
  .description('Parse a markdown spec file')
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (specFile, options) => {
    const context = {
      workDir: process.cwd(),
      verbose: options.verbose
    };
    
    const parser = new MarkdownParserAgent(context);
    const result = await parser.execute({ filePath: resolve(specFile) });
    
    if (result.success && result.data) {
      console.log('✓ Parsed spec:', JSON.stringify(result.data, null, 2));
    } else {
      console.error('✗ Parse failed:', result.error);
      process.exit(1);
    }
  });

program
  .command('generate <specFile>')
  .description('Generate Playwright test from spec file')
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (specFile, options) => {
    const context = {
      workDir: process.cwd(),
      verbose: options.verbose
    };
    
    const parser = new MarkdownParserAgent(context);
    const parseResult = await parser.execute({ filePath: resolve(specFile) });
    
    if (!parseResult.success || !parseResult.data) {
      console.error('✗ Parse failed:', parseResult.error);
      process.exit(1);
    }
    
    const generator = new TestGeneratorAgent(context);
    const genResult = await generator.execute(parseResult.data);
    
    if (genResult.success && genResult.data) {
      console.log('✓ Generated test file:', genResult.data.filePath);
      console.log('\nTest code:');
      console.log(genResult.data.code);
    } else {
      console.error('✗ Generation failed:', genResult.error);
      process.exit(1);
    }
  });

program
  .command('list-agents')
  .description('List all registered agents')
  .action(() => {
    console.log('📦 Registered Agents:');
    agentRegistry.listAgents().forEach(name => {
      console.log(`   - ${name}`);
    });
  });

program
  .command('init')
  .description('Initialize a new spec-kit project')
  .action(async () => {
    const { mkdir, writeFile } = await import('fs/promises');
    const { join } = await import('path');
    
    console.log('🔧 Initializing spec-kit project...\n');
    
    // Create directories
    await mkdir('specs', { recursive: true });
    await mkdir('generated-tests', { recursive: true });
    
    // Create example spec files
    const commonSpec = `# Common Login Test
URL: https://example.com
Type: common
Description: Test basic login functionality

## Test Steps

1. Navigate to URL
2. Click on selector: .login-button
3. Fill input[name='username'] with 'testuser'
4. Fill input[name='password'] with 'password123'
5. Click on button[type='submit']
6. Assert text contains 'Welcome'
`;
    
    await writeFile(join('specs', 'login.md'), commonSpec, 'utf-8');
    
    // Create playwright config
    const playwrightConfig = `import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './generated-tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
`;
    
    await writeFile('playwright.config.ts', playwrightConfig, 'utf-8');
    
    console.log('✓ Created directories: specs/, generated-tests/');
    console.log('✓ Created example spec: specs/login.md');
    console.log('✓ Created playwright.config.ts');
    console.log('\n🎉 Project initialized! Run "spec-kit run" to execute tests.');
  });

program.parse();
