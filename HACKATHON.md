# Playwright Spec Toolkit - Hackathon Project

**Built for AI Hackathon** | Inspired by [GitHub spec-kit](https://github.com/github/spec-kit)

## 🎯 Project Overview

An AI-powered toolkit that transforms **markdown test scenarios** into **executable Playwright tests** using a multi-agent architecture. Write tests in plain English, let AI do the rest!

## ✨ Key Features

### 📝 Markdown-First Testing
```markdown
## Login Test
1. Navigate to "https://example.com/login"
2. Type "user@example.com" in the email input
3. Click on "Login" button
4. Verify that the URL contains "/dashboard"
```

### 🤖 Multi-Agent Architecture
- **Scenario Reader** - Parses markdown → structured data
- **Test Generator** - Structured data → Playwright tests (MCP-ready)
- **Test Runner** - Executes tests → collects results
- **Test Fixer** - Analyzes failures → auto-fixes issues
- **Reporter** - Results → beautiful markdown reports

### ⚡ Complete Workflow
```bash
npm run cli all scenarios/login-tests.md
```

**Output:**
- ✅ Parsed 3 scenarios
- ✅ Generated 3 test files
- ✅ Ran tests (results)
- ✅ Auto-fixed failures
- ✅ Created report

## 🚀 Quick Start

### Installation
```bash
npm install
npm run build
```

### Run Example
```bash
# Try the complete workflow
npm run cli all scenarios/login-tests.md

# View generated tests
ls tests/generated/

# View report
cat reports/report.md
```

## 📖 Commands

| Command | Description | Example |
|---------|-------------|---------|
| `all` | Full pipeline | `npm run cli all scenarios/test.md` |
| `read` | Parse scenario | `npm run cli read scenarios/test.md` |
| `generate` | Create tests | `npm run cli generate scenarios/test.md` |
| `run` | Execute tests | `npm run cli run` |
| `fix` | Auto-fix failures | `npm run cli fix` |
| `report` | Generate report | `npm run cli report` |

## 🏗️ Architecture

```
Markdown → Reader Agent → Generator Agent → Test Files
                              ↓
                         Runner Agent
                              ↓
                         Fixer Agent
                              ↓
                        Reporter Agent → Report
```

### Agent Details

Each agent is **independent** and **AI-ready**:

1. **Scenario Reader** (`scenario-reader.ts`)
   - Parses markdown using `marked`
   - Extracts test steps, preconditions, expected results
   - Natural language understanding

2. **Test Generator** (`test-generator.ts`)
   - Converts steps → Playwright code
   - Smart selector generation
   - **MCP Integration Point** for AI-powered generation

3. **Test Runner** (`test-runner.ts`)
   - Executes Playwright tests
   - Collects results & statistics

4. **Test Fixer** (`test-fixer.ts`)
   - Analyzes failure patterns
   - **MCP Integration Point** for AI-powered fixes
   - Auto-applies common fixes

5. **Reporter** (`reporter.ts`)
   - Generates markdown reports
   - Summary, details, stack traces

## 📚 Documentation

- **[README.md](README.md)** - Project overview & features
- **[USAGE.md](USAGE.md)** - Complete usage guide & examples
- **[AGENTS.md](AGENTS.md)** - Multi-agent architecture details
- **[scenarios/](scenarios/)** - Example test scenarios

## 🎨 Example Scenarios

### Login Tests
```bash
npm run cli all scenarios/login-tests.md
```
- ✅ Valid credentials
- ❌ Invalid credentials
- ⚠️ Empty fields validation

### Shopping Cart
```bash
npm run cli all scenarios/shopping-cart-tests.md
```
- ➕ Add to cart
- 🔢 Update quantity
- ❌ Remove item

## 🔮 MCP Integration

The toolkit is **designed for Playwright MCP integration**:

### Generator Agent (Priority 1)
```typescript
// Current: Rule-based
function convertToSelector(target: string): string {
  // Pattern matching...
}

// With MCP: AI-powered
async function convertToSelector(target: string, context: Context): Promise<string> {
  // Use MCP to generate optimal selector
  const selector = await mcp.generateSelector(target, context);
  return selector;
}
```

### Fixer Agent (Priority 2)
```typescript
// With MCP: Intelligent fixing
async function fixTest(testFile: string, error: Error): Promise<Fix> {
  // Use AI to analyze and fix
  const fix = await mcp.analyzeAndFix(testFile, error);
  await applyFix(fix);
}
```

## 🛠️ Tech Stack

- **TypeScript** - Type-safe code
- **Playwright** - E2E testing framework
- **Commander** - CLI interface
- **Marked** - Markdown parsing
- **Chalk** - Beautiful console output

## 📊 Project Structure

```
hackathon/
├── src/
│   ├── agents/              # 5 AI agents
│   │   ├── scenario-reader.ts
│   │   ├── test-generator.ts
│   │   ├── test-runner.ts
│   │   ├── test-fixer.ts
│   │   └── reporter.ts
│   └── cli.ts              # CLI orchestration
├── scenarios/              # Test scenarios (markdown)
│   ├── login-tests.md
│   └── shopping-cart-tests.md
├── tests/generated/        # Generated Playwright tests
├── reports/               # Test execution reports
├── USAGE.md              # Complete usage guide
├── AGENTS.md             # Architecture deep-dive
└── package.json
```

## 🎯 Hackathon Features

### ✅ Core Requirements Met

1. **Markdown Scenarios** ✅
   - Follows spec-kit approach
   - Natural language steps
   - Common & custom features

2. **Multi-Agent Design** ✅
   - Each step = separate agent
   - Independent & testable
   - AI/MCP-ready architecture

3. **Playwright Test Generation** ✅
   - Generates executable tests
   - Uses Playwright best practices
   - MCP integration points identified

4. **Complete Workflow** ✅
   - `all` command = full pipeline
   - Individual commands for each step
   - Error handling & reporting

### 🚀 Extensibility

Add new agents easily:
```typescript
// src/agents/my-agent.ts
export async function myAgent(input: Input): Promise<Output> {
  // Agent logic
}

// Add to CLI
program.command('mycommand')
  .action(async () => {
    await myAgent(input);
  });
```

## 🎓 Usage Examples

### Basic Usage
```bash
# Generate tests from scenario
npm run cli generate scenarios/login-tests.md

# Run generated tests
npm run cli run

# Generate report
npm run cli report
```

### Advanced Usage
```bash
# Custom output directory
npm run cli generate scenarios/test.md -o tests/custom

# Verbose mode
npm run cli all scenarios/test.md -v

# Run specific test directory
npm run cli run -d tests/custom
```

## 🧪 Testing Your Own Scenarios

1. Create a markdown file in `scenarios/`
2. Write test steps in natural language
3. Run: `npm run cli all scenarios/your-test.md`
4. Check `tests/generated/` for test files
5. View `reports/report.md` for results

## 🎨 Supported Actions

- **Navigate**: `Navigate to "URL"`
- **Click**: `Click on "element"`
- **Type**: `Type "text" in "input"`
- **Select**: `Select "option" from "dropdown"`
- **Wait**: `Wait for "element"`
- **Verify**: `Verify that "condition"`
- **Hover**: `Hover on "element"`

## 📝 License

MIT - Built for AI Hackathon

## 🙏 Acknowledgments

- Inspired by [GitHub spec-kit](https://github.com/github/spec-kit)
- Built for the AI Hackathon
- Powered by Playwright

---

**Ready to test?** Run `npm run cli all scenarios/login-tests.md` and watch the magic! ✨
