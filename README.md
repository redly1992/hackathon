# Spec-Kit AI 🤖

AI-powered testing toolkit for automated feature testing with Playwright. Built for the GitHub Spec-Kit hackathon, this toolkit helps you automatically generate and execute Playwright tests from markdown specifications.

## 🌟 Features

- **📝 Markdown-based Test Specs**: Write test specifications in simple markdown format
- **🤖 Agent-Based Architecture**: Each step handled by specialized agents (Parser, Generator, Executor, Validator)
- **🔄 Auto-Fix & Retry**: Automatically fixes common test failures and retries
- **📊 Task Tracking**: Real-time visibility into test execution workflow
- **🔌 Extensible**: Easily add custom agents through the agent registry
- **🎯 MCP Ready**: Support for Model Context Protocol Playwright server
- **⚡ CLI Interface**: Simple command-line interface for all operations

## 🏗️ Architecture

The toolkit uses an **agent-based architecture** where each component is a separate, composable agent:

```
┌─────────────────────────────────────────┐
│        Orchestrator Agent               │
│   (Coordinates entire workflow)         │
└────────┬────────────────────────────────┘
         │
         ├──► MarkdownParser Agent
         │    (Parses .md specs)
         │
         ├──► TestGenerator Agent
         │    (Generates Playwright tests)
         │
         ├──► TestExecutor Agent
         │    (Runs tests with Playwright)
         │
         └──► TestValidator Agent
              (Validates & auto-fixes failures)
```

## 📦 Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Initialize a new project
npm start init
```

## 🚀 Quick Start

### 1. Create a Test Specification

Create a markdown file in the `specs/` directory:

```markdown
# Login Feature Test
URL: https://example.com/login
Type: common
Description: Verify login functionality

## Test Steps

1. Navigate to URL
2. Click on selector: .login-button
3. Fill input[name='username'] with 'testuser'
4. Fill input[name='password'] with 'password123'
5. Click on button[type='submit']
6. Assert text contains 'Welcome'
```

### 2. Run Tests

```bash
# Run all tests in specs/ directory
npm start run

# Run with verbose output
npm start run -v

# Run with custom spec directory
npm start run -d ./my-specs

# Run with max retries
npm start run -r 3
```

### 3. Other Commands

```bash
# Parse a single spec file
npm start parse specs/login.md

# Generate test without executing
npm start generate specs/login.md

# List all registered agents
npm start list-agents

# Initialize new project
npm start init
```

## 📝 Spec File Format

Spec files use a simple markdown format:

```markdown
# Test Name
URL: https://your-url.com
Type: common|custom
Description: Optional test description

## Test Steps

1. Navigate to URL
2. Click on selector: CSS_SELECTOR
3. Fill SELECTOR with 'value'
4. Assert text contains 'expected text'
5. Wait 2000
```

### Supported Actions

- **Navigate**: `Navigate to URL`
- **Click**: `Click on selector: .button`
- **Fill**: `Fill input[name='field'] with 'value'`
- **Assert Text**: `Assert text contains 'text'`
- **Assert Visible**: `Assert selector: .element`
- **Wait**: `Wait 2000` (milliseconds)

## 🔧 Extending with Custom Agents

The toolkit is designed to be easily extensible. Create a new agent:

```typescript
import { Agent } from 'spec-kit-ai';

export class MyCustomAgent extends Agent<InputType, OutputType> {
  get name(): string {
    return 'MyCustomAgent';
  }
  
  async execute(input: InputType): Promise<AgentResult<OutputType>> {
    // Your custom logic here
    return {
      success: true,
      data: { /* your output */ }
    };
  }
}

// Register your agent
import { agentRegistry } from 'spec-kit-ai';
agentRegistry.register('MyCustomAgent', MyCustomAgent);
```

## 🎯 Auto-Fix Capabilities

The TestValidator agent automatically attempts to fix:

- **Timeout Issues**: Adds longer timeouts and wait strategies
- **Selector Issues**: Makes selectors more resilient with fallbacks
- **Navigation Issues**: Adjusts wait strategies for page loads
- **Assertion Issues**: Adds appropriate timeouts to assertions

Failed tests are automatically retried with fixes applied (configurable retry count).

## 📊 Task Tracking

The Orchestrator agent tracks all task execution:

```bash
# Run with verbose mode to see task logs
npm start run -v
```

Output includes:
- Task execution status (pending/running/completed/failed)
- Agent responsible for each task
- Execution duration
- Success/failure indicators

## 🔌 MCP Playwright Server Support

The toolkit is ready for MCP (Model Context Protocol) integration:

```bash
# Run with MCP support
npm start run --mcp
```

*Note: MCP server implementation is prepared in the codebase and can be connected when available.*

## 📁 Project Structure

```
spec-kit-ai/
├── src/
│   ├── agent.ts                 # Base Agent class & registry
│   ├── types.ts                 # TypeScript interfaces
│   ├── cli.ts                   # CLI implementation
│   ├── index.ts                 # Public API exports
│   └── agents/
│       ├── markdown-parser.agent.ts
│       ├── test-generator.agent.ts
│       ├── test-executor.agent.ts
│       ├── test-validator.agent.ts
│       └── orchestrator.agent.ts
├── examples/                    # Example spec files
├── specs/                       # Your test specifications
├── generated-tests/             # Generated Playwright tests
└── package.json
```

## 🎨 Example Specs

Check the `examples/` directory for sample specifications:

- `login.md` - Basic login flow
- `search.md` - Search functionality
- `registration.md` - User registration
- `checkout.md` - E-commerce checkout flow

## 🤝 Contributing

This is a hackathon project built for the GitHub Spec-Kit initiative. Contributions welcome!

### Adding New Agents

1. Create agent class extending `Agent<TInput, TOutput>`
2. Implement `name` getter and `execute` method
3. Register in `cli.ts` or your custom entry point
4. Use in orchestrator or standalone

### Adding New Test Actions

Edit `markdown-parser.agent.ts` to add new step parsers and `test-generator.agent.ts` to add Playwright code generation.

## 📄 License

MIT

## 🙏 Acknowledgments

Inspired by [github/spec-kit](https://github.com/github/spec-kit) - A toolkit for testing features against specifications.

---

**Built for AI Hackathon** 🚀 | **Powered by Playwright** 🎭 | **Agent-Based** 🤖
