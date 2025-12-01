# 📁 Project Index

Complete file listing for the Playwright Spec Toolkit.

## 📂 Project Structure

```
hackathon/
├── 📄 Documentation
│   ├── README.md                    # Main project overview
│   ├── USAGE.md                     # Complete usage guide
│   ├── AGENTS.md                    # Multi-agent architecture
│   ├── HACKATHON.md                 # Hackathon overview
│   ├── DEMO.md                      # Demo presentation script
│   ├── PROJECT-SUMMARY.md           # Project summary
│   ├── QUICK-REFERENCE.md           # Quick command reference
│   └── INDEX.md                     # This file
│
├── 🔧 Configuration
│   ├── package.json                 # Dependencies & scripts
│   ├── tsconfig.json                # TypeScript config
│   ├── playwright.config.ts         # Playwright config
│   └── .gitignore                   # Git ignore rules
│
├── 💻 Source Code
│   └── src/
│       ├── cli.ts                   # CLI entry point
│       └── agents/
│           ├── scenario-reader.ts   # Agent 1: Parse markdown
│           ├── test-generator.ts    # Agent 2: Generate tests
│           ├── test-runner.ts       # Agent 3: Run tests
│           ├── test-fixer.ts        # Agent 4: Fix failures
│           └── reporter.ts          # Agent 5: Create reports
│
├── 📝 Test Scenarios
│   └── scenarios/
│       ├── login-tests.md           # Example: Login scenarios
│       └── shopping-cart-tests.md   # Example: E-commerce scenarios
│
├── 🧪 Generated Tests
│   └── tests/generated/
│       └── *.spec.ts                # Auto-generated Playwright tests
│
└── 📊 Reports
    └── reports/
        ├── results.json             # Raw test results
        └── report.md                # Human-readable report
```

## 📖 Documentation Guide

### For Getting Started
1. **README.md** - Start here! Project overview and quick start
2. **QUICK-REFERENCE.md** - Command cheatsheet
3. **USAGE.md** - Detailed usage examples

### For Understanding Architecture
1. **AGENTS.md** - Multi-agent design deep-dive
2. **HACKATHON.md** - Hackathon-focused overview
3. **PROJECT-SUMMARY.md** - Complete project summary

### For Demo/Presentation
1. **DEMO.md** - Step-by-step demo script
2. **HACKATHON.md** - Key features to highlight

## 🎯 Key Files by Role

### If You Want To...

**Run the toolkit:**
- See: `README.md` → Quick Start
- Run: `npm run cli all scenarios/login-tests.md`

**Write test scenarios:**
- See: `USAGE.md` → Writing Effective Scenarios
- Example: `scenarios/login-tests.md`

**Understand the architecture:**
- See: `AGENTS.md` → Agent Descriptions
- Code: `src/agents/*.ts`

**Modify or extend:**
- See: `AGENTS.md` → Extending the Architecture
- Code: `src/agents/test-generator.ts` (main logic)

**Present the project:**
- See: `DEMO.md` → Presentation Flow
- See: `HACKATHON.md` → Key Features

**Get quick help:**
- See: `QUICK-REFERENCE.md`

## 📝 Source Files

### CLI (`src/cli.ts`)
Main command-line interface that orchestrates all agents.

**Commands:**
- `all` - Run complete pipeline
- `read` - Parse scenario
- `generate` - Create tests
- `run` - Execute tests
- `fix` - Fix failures
- `report` - Generate report

### Agents

#### 1. Scenario Reader (`src/agents/scenario-reader.ts`)
**Purpose:** Parse markdown scenarios into structured data

**Key Functions:**
- `readScenario()` - Main entry point
- `parseStep()` - Convert natural language to structured steps

**Output:** `ParsedScenario` interface

---

#### 2. Test Generator (`src/agents/test-generator.ts`)
**Purpose:** Generate Playwright test files from scenarios

**Key Functions:**
- `generateTests()` - Main entry point
- `generateTestFile()` - Create test file content
- `generateStepCode()` - Convert step to Playwright code
- `convertToSelector()` - Natural language → CSS selector
- `generateAssertion()` - Create test assertions

**MCP Integration:** This is the primary integration point for AI-powered generation

---

#### 3. Test Runner (`src/agents/test-runner.ts`)
**Purpose:** Execute Playwright tests

**Key Functions:**
- `runTests()` - Execute test suite
- `parseTestOutput()` - Extract results from output

**Output:** `TestResult` with pass/fail stats

---

#### 4. Test Fixer (`src/agents/test-fixer.ts`)
**Purpose:** Analyze and fix test failures

**Key Functions:**
- `fixTests()` - Main entry point
- `analyzeAndFix()` - Pattern-based fixing

**MCP Integration:** AI can enhance error analysis and fix generation

---

#### 5. Reporter (`src/agents/reporter.ts`)
**Purpose:** Generate markdown reports

**Key Functions:**
- `generateReport()` - Main entry point
- `buildMarkdownReport()` - Create report content

**Output:** Formatted markdown with stats and details

## 📋 Example Scenarios

### `scenarios/login-tests.md`
**Contains:**
- Valid credentials test
- Invalid credentials test
- Empty fields validation test

**Features demonstrated:**
- Navigation
- Form filling
- Button clicks
- Assertions
- Expected results

### `scenarios/shopping-cart-tests.md`
**Contains:**
- Add product to cart
- Update cart quantity
- Remove item from cart

**Features demonstrated:**
- Preconditions
- Complex interactions
- State verification

## 🔧 Configuration Files

### `package.json`
**Dependencies:**
- `@playwright/test` - Testing framework
- `commander` - CLI framework
- `marked` - Markdown parser
- `chalk` - Terminal colors

**Scripts:**
- `build` - Compile TypeScript
- `dev` - Watch mode
- `test` - Run Playwright tests
- `cli` - Run CLI tool

### `tsconfig.json`
TypeScript compilation settings:
- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- Source maps enabled

### `playwright.config.ts`
Playwright test configuration:
- Test directory: `tests/generated`
- Reporters: HTML, JSON, List
- Browser: Chromium (default)

## 📊 Output Files

### `tests/generated/*.spec.ts`
Generated Playwright test files:
- One file per scenario
- TypeScript format
- Ready to run with Playwright

### `reports/results.json`
Raw Playwright test results:
- Test suite data
- Pass/fail status
- Error details
- Execution time

### `reports/report.md`
Human-readable report:
- Summary statistics
- Failed test details
- Stack traces
- Pass rate indicators

## 🎓 Learning Path

### Beginner
1. Read `README.md`
2. Run `npm run cli all scenarios/login-tests.md`
3. View generated tests in `tests/generated/`
4. Read `QUICK-REFERENCE.md`

### Intermediate
1. Read `USAGE.md`
2. Create your own scenario
3. Understand the workflow
4. Modify existing scenarios

### Advanced
1. Read `AGENTS.md`
2. Study `src/agents/test-generator.ts`
3. Understand MCP integration points
4. Extend the toolkit

## 🚀 Quick Commands

```bash
# Build
npm run build

# Run examples
npm run cli all scenarios/login-tests.md
npm run cli all scenarios/shopping-cart-tests.md

# Individual steps
npm run cli read scenarios/login-tests.md
npm run cli generate scenarios/login-tests.md
npm run cli run
npm run cli report

# Help
npm run cli --help
npm run cli <command> --help
```

## 📞 Support Resources

| Question | Resource |
|----------|----------|
| How do I install? | `README.md` |
| How do I write scenarios? | `USAGE.md` |
| What commands are available? | `QUICK-REFERENCE.md` |
| How does it work? | `AGENTS.md` |
| How do I demo it? | `DEMO.md` |
| What did we build? | `PROJECT-SUMMARY.md` |

## 🎯 For Hackathon Judges

**Key documents to review:**
1. `HACKATHON.md` - Project overview for hackathon
2. `AGENTS.md` - Technical architecture
3. `PROJECT-SUMMARY.md` - Complete summary
4. `scenarios/login-tests.md` - Example input
5. `tests/generated/*.spec.ts` - Example output

**Quick demo:**
```bash
npm run cli all scenarios/login-tests.md -v
```

---

**Built with ❤️ for the AI Hackathon**
