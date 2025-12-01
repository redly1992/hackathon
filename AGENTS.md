# AI Agent Architecture

This document describes the multi-agent architecture of the Playwright Spec Toolkit.

## Overview

The toolkit uses a **multi-agent design pattern** where each agent has a specific, well-defined responsibility. Agents work in sequence to transform markdown scenarios into executable tests, run them, fix failures, and generate reports.

## Agent Pipeline

```
┌─────────────────┐
│  Markdown File  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Scenario Reader │ Agent 1: Parse markdown → Structured data
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Test Generator  │ Agent 2: Structured data → Playwright tests
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Test Runner    │ Agent 3: Execute tests → Results
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Test Fixer    │ Agent 4: Analyze failures → Fixes
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Reporter     │ Agent 5: Results → Markdown report
└─────────────────┘
```

## Agent Descriptions

### 1. Scenario Reader Agent
**File:** `src/agents/scenario-reader.ts`

**Purpose:** Parse markdown test scenarios into structured, type-safe data.

**Input:**
- Markdown file path

**Output:**
```typescript
interface ParsedScenario {
  metadata: {
    title: string;
    description: string;
    tags: string[];
  };
  scenarios: TestScenario[];
}
```

**Capabilities:**
- Extracts test metadata
- Parses test steps with natural language
- Identifies preconditions and expected results
- Handles multiple scenarios per file

**Enhancement Opportunities:**
- Add support for more markdown features
- Parse tables for data-driven tests
- Extract test tags for selective execution
- Support for custom metadata fields

---

### 2. Test Generator Agent
**File:** `src/agents/test-generator.ts`

**Purpose:** Transform structured scenarios into executable Playwright test files.

**Input:**
- Parsed scenario data
- Output directory

**Output:**
- Playwright `.spec.ts` test files

**Capabilities:**
- Converts natural language steps to Playwright actions
- Generates appropriate selectors
- Creates assertions from verification steps
- Handles multiple test files

**Current Implementation:**
- Rule-based selector conversion
- Pattern matching for actions
- Template-based code generation

**MCP Integration Points:**
This is the primary agent for MCP integration:
- **Smart Selector Generation**: Use AI to convert "the login button" to optimal selectors
- **Context-Aware Code**: Generate idiomatic Playwright code based on scenario context
- **Assertion Inference**: Better understanding of verification requirements
- **Best Practices**: Auto-apply Playwright best practices

**Enhancement Opportunities:**
- Connect to Playwright MCP server
- Use AI for better selector strategies
- Generate page object models
- Add retry logic automatically
- Generate accessibility checks

---

### 3. Test Runner Agent
**File:** `src/agents/test-runner.ts`

**Purpose:** Execute Playwright tests and collect results.

**Input:**
- Test directory path

**Output:**
```typescript
interface TestResult {
  success: boolean;
  total: number;
  passed: number;
  failed: number;
  output: string;
}
```

**Capabilities:**
- Runs Playwright test suite
- Parses test output
- Collects pass/fail statistics
- Handles errors gracefully

**Enhancement Opportunities:**
- Parallel test execution
- Browser configuration
- Custom reporters
- Screenshot/video capture
- Performance metrics

---

### 4. Test Fixer Agent
**File:** `src/agents/test-fixer.ts`

**Purpose:** Analyze test failures and automatically apply fixes.

**Input:**
- Test directory
- Test results JSON

**Output:**
```typescript
interface FixResult {
  fixedCount: number;
  fixes: Array<{
    file: string;
    issue: string;
    fix: string;
  }>;
}
```

**Current Implementation:**
- Pattern-based error detection
- Common fix strategies:
  - Timeout increases
  - Wait conditions
  - Retry logic

**MCP Integration Points:**
This agent benefits greatly from AI:
- **Error Analysis**: Understand complex failure reasons
- **Code Modification**: Generate actual fix code
- **Learning**: Improve based on successful fixes
- **Context**: Use test intent to guide fixes

**Enhancement Opportunities:**
- AI-powered error diagnosis
- Automatic code modification
- Learning from fix history
- Suggest alternative approaches
- Integration with debugging tools

---

### 5. Reporter Agent
**File:** `src/agents/reporter.ts`

**Purpose:** Generate human-readable reports from test results.

**Input:**
- Test results JSON

**Output:**
- Markdown report with:
  - Summary statistics
  - Pass/fail breakdown
  - Error details
  - Stack traces
  - Execution time

**Capabilities:**
- Formats test results
- Calculates statistics
- Creates collapsible sections
- Highlights failures
- Shows trends

**Enhancement Opportunities:**
- HTML reports with charts
- Historical trend analysis
- Failure categorization
- Suggested fixes in report
- Integration with dashboards

---

## Agent Communication

Agents communicate through **well-defined interfaces**:

```typescript
// Each agent exposes a simple async function
export async function agentName(
  input: InputType,
  options: Options
): Promise<OutputType>
```

This design allows:
- **Independence**: Agents can be modified without affecting others
- **Testing**: Each agent can be unit tested
- **Reusability**: Agents can be used in different workflows
- **Extension**: New agents can be added to the pipeline

## CLI Integration

The CLI (`src/cli.ts`) orchestrates the agents:

```typescript
// Individual commands call single agents
playspec read    → Scenario Reader
playspec generate → Reader + Generator
playspec run     → Runner
playspec fix     → Fixer
playspec report  → Reporter

// Composite command chains agents
playspec all → Reader → Generator → Runner → Fixer → Reporter
```

## Error Handling

Each agent implements error handling:

```typescript
try {
  // Agent logic
  return result;
} catch (error) {
  // Log error
  // Return partial results if possible
  // Throw if critical
  throw new Error(`Agent failed: ${error}`);
}
```

## Extending the Architecture

### Adding a New Agent

1. **Create agent file**: `src/agents/my-agent.ts`

2. **Define interfaces**:
```typescript
export interface MyAgentInput { /* ... */ }
export interface MyAgentOutput { /* ... */ }
```

3. **Implement agent**:
```typescript
export async function myAgent(
  input: MyAgentInput,
  verbose: boolean = false
): Promise<MyAgentOutput> {
  // Agent logic
}
```

4. **Add to CLI**: Update `src/cli.ts`

5. **Update pipeline**: Add to `all` command if needed

### Example: Adding a Coverage Agent

```typescript
// src/agents/coverage-agent.ts
export async function analyzeCoverage(
  testDir: string,
  verbose: boolean
): Promise<CoverageReport> {
  // Run coverage analysis
  // Parse coverage data
  // Generate report
}

// Add to CLI
program
  .command('coverage')
  .description('Analyze test coverage')
  .action(async (options) => {
    const result = await analyzeCoverage(options.dir, options.verbose);
    console.log(result);
  });
```

## Best Practices

1. **Single Responsibility**: Each agent does one thing well
2. **Type Safety**: Use TypeScript interfaces for all inputs/outputs
3. **Error Handling**: Graceful degradation and clear error messages
4. **Logging**: Verbose mode for debugging
5. **Documentation**: Clear docs for each agent's purpose

## MCP Integration Strategy

For the hackathon, focus MCP integration on:

### Priority 1: Test Generator
- Connect to Playwright MCP
- Use AI for selector generation
- Improve natural language understanding

### Priority 2: Test Fixer
- Use AI to analyze errors
- Generate fixes automatically
- Learn from successful fixes

### Priority 3: Scenario Reader
- Better natural language parsing
- Extract implicit test steps
- Suggest missing scenarios

## Agent Metrics

Track agent performance:
- Execution time
- Success rate
- Generated code quality
- Fix success rate
- Report completeness

## Future Enhancements

1. **Parallel Execution**: Run agents in parallel where possible
2. **Caching**: Cache parsed scenarios and generated tests
3. **Incremental**: Only regenerate changed tests
4. **Validation**: Validate test syntax before running
5. **Optimization**: Optimize generated code for speed

## Summary

The multi-agent architecture provides:
- ✅ Clear separation of concerns
- ✅ Easy to understand and modify
- ✅ Perfect for AI/MCP integration
- ✅ Extensible for new features
- ✅ Testable components

Each agent can be enhanced independently, making this a flexible foundation for your hackathon project!
