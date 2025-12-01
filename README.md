# 🌱 Playwright Spec Toolkit

> **AI Hackathon Project** - Markdown-driven E2E testing with multi-agent AI architecture

An AI-powered toolkit for generating and running Playwright tests from markdown scenarios, inspired by [GitHub spec-kit](https://github.com/github/spec-kit).

## ✨ What is This?

Write your E2E tests in **plain English markdown**, and let AI agents transform them into **executable Playwright tests**.

```markdown
## Login Test
1. Navigate to "https://app.example.com/login"
2. Type "user@example.com" in the email input
3. Type "password123" in the password input
4. Click on the "Login" button
5. Verify that the URL contains "/dashboard"
```

↓ **Becomes** ↓

```typescript
test('Login Test', async ({ page }) => {
  await page.goto('https://app.example.com/login');
  await page.fill('input[type="email"]', 'user@example.com');
  await page.fill('input[type="password"]', 'password123');
  await page.click('button:has-text("Login")');
  await expect(page).toHaveURL(/\/dashboard/);
});
```

## 🚀 Features

- 📖 **Markdown-First** - Write test scenarios in natural language
- 🤖 **Multi-Agent AI** - 5 specialized agents working in pipeline
- 🔨 **Auto-Generation** - Convert scenarios to Playwright tests
- 🧠 **MCP Integration** - AI-powered test generation via Model Context Protocol
- 🏃 **Auto-Execution** - Run tests and collect results
- 🔧 **Auto-Fix** - Intelligent analysis and fixing of failures
- 📊 **Auto-Report** - Beautiful markdown reports with insights
- ⚡ **One Command** - Complete workflow with `all` command

## Architecture

The toolkit follows a multi-agent design where each agent has a specific responsibility:

1. **Scenario Reader Agent** - Parses markdown test scenarios into structured data
2. **Test Generator Agent** - Generates Playwright test files from scenarios (uses Playwright MCP)
3. **Test Runner Agent** - Executes Playwright tests and collects results
4. **Test Fixer Agent** - Analyzes failures and automatically fixes common issues
5. **Reporter Agent** - Generates detailed test execution reports

## 🎯 Quick Start (2 minutes)

### 1. Install
```bash
npm install
npm run build
```

### 2. Try It!
```bash
# Run the complete workflow on example scenario
npm run cli all scenarios/login-tests.md

# What happens:
# ✅ Parses markdown scenario
# ✅ Generates 3 Playwright test files
# ✅ Runs the tests
# ✅ Analyzes failures and fixes them
# ✅ Creates a detailed report
```

### 3. View Results
```bash
# See generated Playwright tests
ls tests/generated/

# Read the test execution report
cat reports/report.md
```

**That's it!** You just went from markdown to working Playwright tests. 🎉

## CLI Commands

### `playspec all`
Run the complete workflow (read → generate → run → fix → report)

```bash
npm run cli all <scenario.md> [options]
```

### `playspec read`
Parse a markdown scenario file

```bash
npm run cli read <scenario.md> [-v]
```

### `playspec generate`
Generate Playwright tests from a scenario

```bash
npm run cli generate <scenario.md> [-o <output-dir>] [-v]
```

### `playspec run`
Execute Playwright tests

```bash
npm run cli run [-d <test-dir>] [-v]
```

### `playspec fix`
Analyze and fix failing tests

```bash
npm run cli fix [-d <test-dir>] [-r <report-file>] [-v]
```

### `playspec report`
Generate test execution report

```bash
npm run cli report [-i <results.json>] [-o <report.md>] [-v]
```

## Markdown Scenario Format

### Basic Structure

```markdown
# Feature Name

Brief description of the feature being tested.

## Test Case Name

Description of what this test verifies.

### Test Steps

1. Navigate to "https://example.com"
2. Click on the "Button Text" button
3. Type "value" in the input field
4. Verify that the element is visible

### Expected Results

- List of expected outcomes
- What should happen when test passes
```

### Supported Actions

- **Navigate**: `Navigate to "URL"`
- **Click**: `Click on "element"`
- **Type**: `Type "text" in "element"`
- **Select**: `Select "option" from "dropdown"`
- **Verify**: `Verify that "condition"`
- **Wait**: `Wait for "element"`
- **Hover**: `Hover on "element"`

### Preconditions (Optional)

```markdown
### Preconditions

- User is logged in
- Database is seeded with test data
```

### Expected Results (Optional)

```markdown
### Expected Results

- Form is submitted successfully
- User sees confirmation message
```

## Example Scenarios

Two example scenarios are provided:

1. **`scenarios/login-tests.md`** - Common login test cases
2. **`scenarios/shopping-cart-tests.md`** - E-commerce cart functionality

Try them out:

```bash
npm run cli all scenarios/login-tests.md
npm run cli all scenarios/shopping-cart-tests.md
```

## Project Structure

```
hackathon/
├── src/
│   ├── agents/
│   │   ├── scenario-reader.ts    # Markdown parser agent
│   │   ├── test-generator.ts     # Test generation agent
│   │   ├── test-runner.ts        # Test execution agent
│   │   ├── test-fixer.ts         # Test fixing agent
│   │   └── reporter.ts           # Report generation agent
│   └── cli.ts                    # CLI interface
├── scenarios/                    # Test scenarios in markdown
├── tests/generated/              # Generated Playwright tests
├── reports/                      # Test execution reports
├── package.json
├── tsconfig.json
└── playwright.config.ts
```

## MCP Integration

The toolkit uses **Model Context Protocol (MCP)** for AI-enhanced test generation!

### ✨ What is MCP?

MCP is an open protocol by Anthropic that standardizes how AI applications connect to data sources and tools. It's like "USB-C for AI" - providing a universal connector for AI capabilities.

### 🚀 How to Use

```bash
# MCP-enhanced generation (enabled by default)
npm run cli generate scenarios/login-tests.md -v

# Output shows:
# Using MCP-enhanced generation
# MCP Test Generator initialized
# ✓ MCP generator connected

# Disable MCP if needed
npm run cli generate scenarios/login-tests.md --no-mcp
```

### 🎯 Benefits

- **Smart Selectors** - AI generates optimal selectors using accessibility roles, data-testid, and semantic patterns
- **Context-Aware Code** - Understands test intent and generates idiomatic Playwright code  
- **Best Practices** - Automatically applies proper waiting strategies, error handling, and assertions
- **Self-Healing Tests** - Creates resilient selectors that adapt to minor UI changes

### 📊 Example Improvement

**Before MCP:**
```typescript
await page.fill('input', 'test@example.com');
await page.click('button:has-text("the Login")');
```

**After MCP:**
```typescript
// Smart selector with multiple fallback strategies
await page.locator('input[type="email"], input[name="email"], [data-testid*="email"]').fill('test@example.com');

// Accessible selector with role attribute
await page.locator('button:has-text("Login"), [role="button"]:has-text("Login")').click();
```

### 📖 Learn More

See **[`MCP-INTEGRATION.md`](MCP-INTEGRATION.md)** for complete documentation:
- Architecture details
- Smart selector generation logic
- Configuration options
- Future enhancements

## Contributing

This toolkit was built for an AI hackathon. Contributions and improvements are welcome!

## License

MIT

---

Built with ❤️ for the AI Hackathon
