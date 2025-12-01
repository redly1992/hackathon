# Quick Setup Guide

Get started with Spec-Kit AI in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

```bash
# 1. Navigate to project directory
cd c:\Topicus\hackathon

# 2. Install dependencies
npm install

# 3. Build the TypeScript project
npm run build

# 4. Install Playwright browsers
npx playwright install chromium
```

## Quick Start

### Option 1: Use the Init Command

```bash
# Initialize project structure
npm start init
```

This creates:
- `specs/` directory with example spec
- `generated-tests/` directory
- `playwright.config.ts`

### Option 2: Manual Setup

```bash
# Create directories
mkdir specs
mkdir generated-tests

# Copy example specs
cp examples/login.md specs/
```

## Run Your First Test

```bash
# Run all tests
npm start run

# Run with verbose output
npm start run -v

# Run specific directory
npm start run -d ./specs
```

## Expected Output

```
🚀 Spec-Kit AI - Starting test execution

[Orchestrator] Starting test orchestration workflow
[Orchestrator] Found 1 spec files

=== Processing: specs/login.md ===
[MarkdownParser] Parsing spec file: specs/login.md
[MarkdownParser] Parsed spec: Login Feature Test with 7 steps
[TestGenerator] Generating test for: Login Feature Test
[TestGenerator] Generated test file: generated-tests/login-feature-test.spec.ts
[TestExecutor] Executing test: Login Feature Test
[TestExecutor] Running: npx playwright test "generated-tests/login-feature-test.spec.ts"
[TestExecutor] Test passed in 2341ms
✓ Test passed: Login Feature Test

=== Test Summary ===
Total: 1, Passed: 1, Failed: 0

📊 Final Results:
   Total Tests: 1
   ✓ Passed: 1
   ✗ Failed: 0
   Success Rate: 100.0%
```

## CLI Commands Reference

### Run Tests
```bash
npm start run [options]
  -d, --spec-dir <dir>     Spec directory (default: ./specs)
  -r, --retries <number>   Max retries (default: 2)
  -v, --verbose           Verbose output
  --mcp                   Use MCP Playwright server
```

### Parse Spec
```bash
npm start parse <specFile>
  -v, --verbose           Verbose output
```

### Generate Test
```bash
npm start generate <specFile>
  -v, --verbose           Verbose output
```

### List Agents
```bash
npm start list-agents
```

### Initialize Project
```bash
npm start init
```

## Create Your First Spec

1. Create `specs/my-test.md`:

```markdown
# My First Test
URL: https://example.com
Type: common
Description: Test the homepage

## Test Steps

1. Navigate to URL
2. Assert text contains 'Example Domain'
3. Assert selector: h1
```

2. Run it:

```bash
npm start run
```

3. Check generated test:

```bash
cat generated-tests/my-first-test.spec.ts
```

## Troubleshooting

### Error: Cannot find module
```bash
# Rebuild the project
npm run build
```

### Error: Playwright not found
```bash
# Install Playwright
npx playwright install
```

### Tests timing out
```bash
# Increase retries
npm start run -r 5
```

### See verbose logs
```bash
# Enable verbose mode
npm start run -v
```

## Development Mode

For active development with auto-rebuild:

```bash
# Terminal 1: Watch mode
npm run dev

# Terminal 2: Run tests
npm start run -v
```

## What's Next?

1. Check `examples/` for more spec samples
2. Read `EXTENDING.md` to create custom agents
3. Review `SPEC_TEMPLATE.md` for spec format details
4. Explore the generated Playwright tests in `generated-tests/`

## Common Workflows

### Daily Testing
```bash
# Run all specs with verbose output
npm start run -v
```

### CI/CD Integration
```bash
# Run in CI mode with retries
npm start run -r 3
```

### Development Testing
```bash
# Parse and generate only (no execution)
npm start generate specs/my-feature.md
```

### Debugging
```bash
# Check what agents are available
npm start list-agents

# Parse a spec to verify format
npm start parse specs/my-test.md
```

## Support

- Check examples in `examples/`
- Read the full README.md
- Review agent code in `src/agents/`

Happy Testing! 🎭✨
