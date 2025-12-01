# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLI Layer                            │
│  (Commander.js - User Interface)                             │
│                                                               │
│  Commands: run | parse | generate | list-agents | init       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    Agent Registry                            │
│  (Manages all available agents)                              │
│                                                               │
│  Registered Agents:                                          │
│  • MarkdownParser                                            │
│  • TestGenerator                                             │
│  • TestExecutor                                              │
│  • TestValidator                                             │
│  • Orchestrator                                              │
│  • [Your Custom Agents]                                      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  Orchestrator Agent                          │
│  (Workflow Coordinator + Task Tracker)                       │
│                                                               │
│  Responsibilities:                                           │
│  • Discover spec files                                       │
│  • Coordinate agent execution                                │
│  • Track tasks (pending/running/completed/failed)            │
│  • Manage retry logic                                        │
│  • Aggregate results                                         │
└────────────────────┬────────────────────────────────────────┘
                     │
         ┌───────────┼───────────┬──────────────┐
         ▼           ▼           ▼              ▼
    ┌────────┐  ┌────────┐  ┌────────┐    ┌────────┐
    │ Parser │  │Generator│ │Executor│    │Validator│
    │ Agent  │  │ Agent  │  │ Agent  │    │ Agent   │
    └────────┘  └────────┘  └────────┘    └────────┘
         │           │           │              │
         ▼           ▼           ▼              ▼
```

## Data Flow

```
┌──────────────┐
│  Spec File   │  (Markdown .md)
│  specs/*.md  │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│  MarkdownParser      │
│  Agent               │
│  • Parses markdown   │
│  • Extracts metadata │
│  • Parses steps      │
└──────┬───────────────┘
       │
       ▼  TestSpec object
       │  { name, url, type, steps[] }
       │
       ▼
┌──────────────────────┐
│  TestGenerator       │
│  Agent               │
│  • Generates code    │
│  • Creates .spec.ts  │
│  • Writes to disk    │
└──────┬───────────────┘
       │
       ▼  GeneratedTest object
       │  { spec, filePath, code }
       │
       ▼
┌──────────────────────┐
│  TestExecutor        │
│  Agent               │
│  • Runs Playwright   │
│  • Collects results  │
│  • Captures errors   │
└──────┬───────────────┘
       │
       ▼  TestResult object
       │  { spec, filePath, passed, error, duration }
       │
       ├─── (if passed) ─────────────────┐
       │                                  │
       ▼                                  ▼
       │                          ┌────────────┐
       │                          │  Success   │
       │                          │  Report    │
       │                          └────────────┘
       │
       ├─── (if failed) ──────────┐
       │                           │
       ▼                           ▼
┌──────────────────────┐    ┌───────────┐
│  TestValidator       │    │  Retry?   │
│  Agent               │    └─────┬─────┘
│  • Analyzes errors   │          │
│  • Applies fixes     │    ┌─────▼──────┐
│  • Rewrites test     │    │  Yes: Loop │
└──────────────────────┘    │  No: Fail  │
                            └────────────┘
```

## Agent Communication

```
┌─────────────────────────────────────────────┐
│              Base Agent Class               │
│                                             │
│  Properties:                                │
│  • context: { workDir, verbose, mcpEnabled }│
│  • name: string                             │
│                                             │
│  Methods:                                   │
│  • execute(input): Promise<AgentResult>     │
│  • log(message)                             │
│  • logError(message)                        │
└─────────────────────────────────────────────┘
                     ▲
                     │ extends
         ┌───────────┴───────────┐
         │                       │
    ┌────┴─────┐           ┌────┴─────┐
    │ Concrete │           │ Concrete │
    │ Agent 1  │           │ Agent 2  │
    └──────────┘           └──────────┘
```

## Task Tracking System

```
┌─────────────────────────────────────────────┐
│              Task Lifecycle                 │
└─────────────────────────────────────────────┘

Task Object:
{
  id: "task-1",
  name: "Parse Spec",
  agent: "MarkdownParser",
  status: "pending" | "running" | "completed" | "failed",
  startTime: 1234567890,
  endTime: 1234567990,
  result: { ... },
  error: "error message"
}

Flow:
  pending ──► running ──► completed
                  │
                  └──────► failed
```

## Extensibility Points

```
1. Custom Agents
   └─► Extend Agent<TInput, TOutput>
   └─► Register with agentRegistry
   └─► Use in orchestrator or standalone

2. Custom Actions (in specs)
   └─► Add to MarkdownParserAgent
   └─► Add to TestGeneratorAgent

3. Custom Fixes (validator)
   └─► Add fix patterns in TestValidatorAgent

4. Custom CLI Commands
   └─► Add to cli.ts using Commander

5. MCP Integration Points
   └─► TestExecutorAgent.buildMCPCommand()
   └─► Context.mcpEnabled flag
```

## File Structure

```
spec-kit-ai/
│
├── src/                        # Source code
│   ├── types.ts               # TypeScript interfaces
│   ├── agent.ts               # Base agent + registry
│   ├── cli.ts                 # CLI implementation
│   ├── index.ts               # Public exports
│   │
│   └── agents/                # Agent implementations
│       ├── markdown-parser.agent.ts
│       ├── test-generator.agent.ts
│       ├── test-executor.agent.ts
│       ├── test-validator.agent.ts
│       └── orchestrator.agent.ts
│
├── examples/                   # Example specs
│   ├── login.md
│   ├── search.md
│   ├── registration.md
│   └── checkout.md
│
├── specs/                      # User specs (created at runtime)
├── generated-tests/            # Generated Playwright tests
│
├── dist/                       # Compiled JS (after build)
│
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── README.md
├── QUICKSTART.md
├── EXTENDING.md
└── SPEC_TEMPLATE.md
```

## Design Principles

1. **Separation of Concerns**: Each agent has one responsibility
2. **Composability**: Agents can be used independently or together
3. **Extensibility**: Easy to add new agents via registry
4. **Type Safety**: Full TypeScript typing throughout
5. **Error Handling**: Graceful failures with detailed error messages
6. **Observability**: Task tracking and verbose logging
7. **Retry Logic**: Automatic retries with intelligent fixes

## Technology Stack

- **Language**: TypeScript
- **Test Framework**: Playwright
- **CLI**: Commander.js
- **Markdown Parsing**: markdown-it
- **Build**: TypeScript Compiler
- **Runtime**: Node.js 18+

## Integration Points

### Current
- File system (specs and generated tests)
- Playwright test runner
- Command line interface

### Future/Planned
- MCP Playwright Server integration
- CI/CD pipelines
- Test result dashboards
- Custom reporter plugins
- Real-time test monitoring

## Performance Characteristics

- **Parallel Execution**: Tests can run in parallel (Playwright config)
- **Incremental**: Each spec processed independently
- **Stateless**: Agents are stateless (can be parallelized)
- **Resource Efficient**: Only loads what's needed

## Security Considerations

- Executes arbitrary Playwright tests (from generated code)
- File system access for reading specs and writing tests
- Command execution for running Playwright
- No network access beyond test execution
