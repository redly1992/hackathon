# Demo Script for Playwright Spec Toolkit

This script demonstrates the complete workflow of the toolkit.

## Setup (Already Done)
```bash
npm install
npm run build
```

## Demo 1: Parse a Scenario

**Command:**
```bash
npm run cli read scenarios/login-tests.md
```

**What happens:**
- Reads the markdown file
- Parses test structure
- Extracts test steps
- Shows structured JSON output

**Expected output:**
```json
{
  "metadata": {
    "title": "Login Feature Test Scenarios",
    "description": "...",
    "tags": []
  },
  "scenarios": [
    {
      "title": "User Login - Valid Credentials",
      "steps": [...]
    }
  ]
}
```

---

## Demo 2: Generate Tests

**Command:**
```bash
npm run cli generate scenarios/login-tests.md -v
```

**What happens:**
- Reads and parses scenario
- Generates Playwright test files
- Saves to `tests/generated/`

**Expected output:**
```
🔨 Generating tests from scenario...
Reading scenario from: scenarios/login-tests.md
Parsed 3 scenarios
Generated: user-login-valid-credentials.spec.ts
Generated: user-login-invalid-credentials.spec.ts
Generated: user-login-empty-fields.spec.ts
✅ Tests generated successfully at tests/generated
```

**View generated test:**
```bash
cat tests/generated/user-login-valid-credentials.spec.ts
```

---

## Demo 3: Complete Workflow

**Command:**
```bash
npm run cli all scenarios/shopping-cart-tests.md -v
```

**What happens:**
1. **Read** - Parse markdown scenario
2. **Generate** - Create Playwright tests
3. **Run** - Execute tests (may fail if no test server)
4. **Fix** - Analyze and fix failures
5. **Report** - Generate markdown report

**Expected output:**
```
🎯 Starting complete test workflow...

Step 1/5: 📖 Reading scenario...
✅ Scenario parsed

Step 2/5: 🔨 Generating tests...
✅ Tests generated at tests/generated

Step 3/5: 🚀 Running tests...
(Tests run - may show failures if no server)

Step 4/5: 🔧 Fixing failed tests...
✅ Fixed N tests

Step 5/5: 📊 Generating report...
✅ Report generated at reports/report.md

🎉 Workflow completed successfully!
```

**View the report:**
```bash
cat reports/report.md
```

---

## Demo 4: Individual Steps

### Step-by-Step Workflow

1. **Generate tests:**
```bash
npm run cli generate scenarios/login-tests.md
```

2. **View generated files:**
```bash
ls -la tests/generated/
```

3. **Run tests:**
```bash
npm run cli run -v
```

4. **Generate report:**
```bash
npm run cli report
```

5. **View report:**
```bash
cat reports/report.md
```

---

## Demo 5: Custom Scenario

Create a new scenario:

**File: `scenarios/demo-test.md`**
```markdown
# Demo Feature

## Simple Navigation Test

### Test Steps

1. Navigate to "https://playwright.dev"
2. Verify that the page title contains "Playwright"
3. Click on "Get started" link
4. Verify that the URL contains "/intro"
```

**Run it:**
```bash
npm run cli all scenarios/demo-test.md -v
```

---

## Key Features to Highlight

### 1. Markdown-First Approach
Show how easy it is to write tests in natural language.

### 2. Multi-Agent Architecture
Explain each agent's role:
- **Reader** - Parses markdown
- **Generator** - Creates tests
- **Runner** - Executes tests
- **Fixer** - Auto-fixes failures
- **Reporter** - Creates reports

### 3. MCP Integration Points
Point out where MCP would enhance:
- Generator agent (smart selectors)
- Fixer agent (intelligent fixes)

### 4. Extensibility
Show how easy it is to add new agents or modify existing ones.

---

## Common Commands Summary

```bash
# Read and validate scenario
npm run cli read scenarios/login-tests.md

# Generate tests only
npm run cli generate scenarios/login-tests.md

# Run tests only
npm run cli run

# Fix failed tests
npm run cli fix

# Generate report
npm run cli report

# Complete workflow
npm run cli all scenarios/login-tests.md

# With verbose output
npm run cli all scenarios/login-tests.md -v

# Custom output directory
npm run cli generate scenarios/test.md -o tests/custom
```

---

## Files to Show

1. **Scenario File**: `scenarios/login-tests.md`
   - Show natural language test steps

2. **Generated Test**: `tests/generated/user-login-valid-credentials.spec.ts`
   - Show how markdown becomes Playwright code

3. **Report**: `reports/report.md`
   - Show test results and statistics

4. **Agent Code**: `src/agents/test-generator.ts`
   - Show the selector conversion logic
   - Point out MCP integration opportunities

5. **Architecture Doc**: `AGENTS.md`
   - Explain the multi-agent design

---

## Presentation Flow

1. **Problem Statement**
   - Writing E2E tests is complex
   - Requires coding knowledge
   - Time-consuming

2. **Solution**
   - Write tests in markdown
   - AI agents handle conversion
   - Automatic execution and fixing

3. **Demo**
   - Show scenario file
   - Run `all` command
   - Show generated tests
   - Show report

4. **Architecture**
   - Multi-agent design
   - Each agent has clear responsibility
   - MCP integration ready

5. **Future Enhancements**
   - Playwright MCP for smarter generation
   - AI-powered test fixing
   - Learning from test history

---

## Tips for Demo

- Use `-v` flag for verbose output
- Keep terminal window visible
- Have scenarios open in editor
- Show before/after (markdown → Playwright)
- Explain each agent's role
- Point out extensibility

Good luck with your presentation! 🚀
