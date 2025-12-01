# How to Add a Custom Agent

This guide shows you how to extend Spec-Kit AI with your own custom agents.

## Step 1: Create Your Agent Class

Create a new file in `src/agents/` or your custom location:

```typescript
// src/agents/my-custom.agent.ts
import { Agent } from '../agent.js';
import { AgentResult } from '../types.js';

interface MyInput {
  // Define your input structure
  data: string;
}

interface MyOutput {
  // Define your output structure
  result: string;
  processed: boolean;
}

export class MyCustomAgent extends Agent<MyInput, MyOutput> {
  // Required: Return the agent name
  get name(): string {
    return 'MyCustomAgent';
  }
  
  // Required: Implement the execution logic
  async execute(input: MyInput): Promise<AgentResult<MyOutput>> {
    try {
      // Log progress (respects verbose flag)
      this.log(`Processing: ${input.data}`);
      
      // Your custom logic here
      const result = await this.processData(input.data);
      
      // Return success result
      return {
        success: true,
        data: {
          result,
          processed: true
        }
      };
    } catch (error: any) {
      // Log errors
      this.logError(error.message);
      
      // Return failure result
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  // Your custom methods
  private async processData(data: string): Promise<string> {
    // Implementation here
    return data.toUpperCase();
  }
}
```

## Step 2: Register Your Agent

Add your agent to the registry in `src/cli.ts`:

```typescript
import { MyCustomAgent } from './agents/my-custom.agent.js';

// Add to existing registrations
agentRegistry.register('MyCustomAgent', MyCustomAgent);
```

## Step 3: Use Your Agent

### Option A: Use in Orchestrator

Modify the orchestrator to include your agent:

```typescript
const myAgent = new MyCustomAgent(this.context);
const task = this.createTask('My Custom Task', 'MyCustomAgent');
const result = await this.runTask(task, () =>
  myAgent.execute({ data: 'test' })
);
```

### Option B: Create a CLI Command

Add a new command in `src/cli.ts`:

```typescript
program
  .command('custom <input>')
  .description('Run custom agent')
  .option('-v, --verbose', 'Verbose output', false)
  .action(async (input, options) => {
    const context = {
      workDir: process.cwd(),
      verbose: options.verbose
    };
    
    const myAgent = new MyCustomAgent(context);
    const result = await myAgent.execute({ data: input });
    
    if (result.success) {
      console.log('✓ Result:', result.data);
    } else {
      console.error('✗ Failed:', result.error);
      process.exit(1);
    }
  });
```

### Option C: Use Standalone

```typescript
import { MyCustomAgent } from './agents/my-custom.agent.js';

const agent = new MyCustomAgent({
  workDir: process.cwd(),
  verbose: true
});

const result = await agent.execute({ data: 'test' });
console.log(result);
```

## Advanced: Agent with Dependencies

Create an agent that uses other agents:

```typescript
export class CompositeAgent extends Agent<string, string> {
  get name(): string {
    return 'CompositeAgent';
  }
  
  async execute(input: string): Promise<AgentResult<string>> {
    // Use other agents
    const agent1 = new MyCustomAgent(this.context);
    const result1 = await agent1.execute({ data: input });
    
    if (!result1.success) {
      return result1 as AgentResult<string>;
    }
    
    const agent2 = new AnotherAgent(this.context);
    const result2 = await agent2.execute(result1.data);
    
    return result2;
  }
}
```

## Best Practices

1. **Always handle errors**: Wrap execution in try-catch
2. **Use logging**: Call `this.log()` and `this.logError()`
3. **Type safety**: Define clear input/output interfaces
4. **Single responsibility**: Each agent should do one thing well
5. **Composability**: Design agents to work together
6. **Context awareness**: Use `this.context` for configuration

## Example: Screenshot Agent

Here's a complete example of a screenshot agent:

```typescript
import { Agent } from '../agent.js';
import { AgentResult, TestSpec } from '../types.js';
import { chromium } from 'playwright';
import { writeFile } from 'fs/promises';
import { join } from 'path';

interface ScreenshotInput {
  url: string;
  name: string;
}

interface ScreenshotOutput {
  path: string;
  size: number;
}

export class ScreenshotAgent extends Agent<ScreenshotInput, ScreenshotOutput> {
  get name(): string {
    return 'Screenshot';
  }
  
  async execute(input: ScreenshotInput): Promise<AgentResult<ScreenshotOutput>> {
    try {
      this.log(`Taking screenshot of: ${input.url}`);
      
      const browser = await chromium.launch();
      const page = await browser.newPage();
      
      await page.goto(input.url);
      const screenshot = await page.screenshot({ fullPage: true });
      
      await browser.close();
      
      const fileName = `${input.name}-${Date.now()}.png`;
      const filePath = join(this.context.workDir, 'screenshots', fileName);
      
      await writeFile(filePath, screenshot);
      
      this.log(`Saved screenshot: ${filePath}`);
      
      return {
        success: true,
        data: {
          path: filePath,
          size: screenshot.length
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
}
```

## Testing Your Agent

Create a simple test:

```typescript
// test-my-agent.ts
import { MyCustomAgent } from './src/agents/my-custom.agent.js';

const agent = new MyCustomAgent({
  workDir: process.cwd(),
  verbose: true
});

const result = await agent.execute({ data: 'test input' });

console.assert(result.success, 'Agent should succeed');
console.assert(result.data?.processed, 'Data should be processed');

console.log('✓ All tests passed');
```

Run with: `node test-my-agent.ts`

## Need Help?

Check the existing agents in `src/agents/` for more examples!
