# Getting Started with Playwright Spec Toolkit

This guide will help you get started with the Playwright Spec Toolkit for the AI hackathon.

## What is This?

The Playwright Spec Toolkit is an AI-powered testing framework that:
- Reads test scenarios written in **simple markdown**
- Automatically generates **executable Playwright tests**
- Runs tests and **analyzes failures**
- Provides **detailed reports**

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Your First Test

### Step 1: Write a Scenario

Create a file `scenarios/my-test.md`:

```markdown
# My Application Tests

## Homepage Load Test

### Test Steps

1. Navigate to "https://example.com"
2. Verify that the page title contains "Example"
3. Click on the "Get Started" button
4. Verify that the URL contains "/start"
```

### Step 2: Generate and Run

```bash
# Option 1: Run everything at once
npm run cli all scenarios/my-test.md

# Option 2: Step by step
npm run cli generate scenarios/my-test.md
npm run cli run
npm run cli report
```

## Command Reference

### `all` - Complete Workflow
Runs the entire pipeline: read → generate → run → fix → report

```bash
npm run cli all <scenario-file.md> [options]

Options:
  -o, --output <dir>    Output directory (default: tests/generated)
  -v, --verbose         Show detailed output
```

**Example:**
```bash
npm run cli all scenarios/login-tests.md -v
```

### `read` - Parse Scenario
Parse and validate a markdown scenario

```bash
npm run cli read <scenario-file.md> [-v]
```

**Example:**
```bash
npm run cli read scenarios/login-tests.md
```

### `generate` - Create Tests
Generate Playwright test files from scenarios

```bash
npm run cli generate <scenario-file.md> [options]

Options:
  -o, --output <dir>    Output directory (default: tests/generated)
  -v, --verbose         Show detailed output
```

**Example:**
```bash
npm run cli generate scenarios/shopping-cart-tests.md -o tests/cart
```

### `run` - Execute Tests
Run the generated Playwright tests

```bash
npm run cli run [options]

Options:
  -d, --dir <dir>       Test directory (default: tests/generated)
  -v, --verbose         Show detailed output
```

**Example:**
```bash
npm run cli run -d tests/generated -v
```

### `fix` - Auto-Fix Failures
Analyze and automatically fix common test failures

```bash
npm run cli fix [options]

Options:
  -d, --dir <dir>       Test directory (default: tests/generated)
  -r, --report <file>   Results file (default: reports/results.json)
  -v, --verbose         Show detailed output
```

**Example:**
```bash
npm run cli fix -v
```

### `report` - Generate Report
Create a detailed markdown report of test results

```bash
npm run cli report [options]

Options:
  -i, --input <file>    Results file (default: reports/results.json)
  -o, --output <file>   Report file (default: reports/report.md)
  -v, --verbose         Show detailed output
```

**Example:**
```bash
npm run cli report -o reports/my-report.md
```

## Writing Effective Scenarios

### Basic Structure

```markdown
# Feature Name

Brief description of what you're testing.

## Test Case Name

What this specific test verifies.

### Test Steps

1. Step one
2. Step two
3. Step three

### Expected Results

- What should happen
- Additional outcomes
```

### Supported Actions

#### Navigation
```markdown
1. Navigate to "https://example.com/page"
2. Go to "https://example.com/other"
```

#### Clicking
```markdown
1. Click on "Submit" button
2. Click on the "Login" link
3. Click on the save button
```

#### Typing/Filling
```markdown
1. Type "user@example.com" in the email input
2. Enter "password123" in the password input
3. Fill "John Doe" in the name field
```

#### Selecting
```markdown
1. Select "Option 1" from the dropdown
```

#### Waiting
```markdown
1. Wait for the loading spinner
2. Wait for the dashboard
```

#### Verification
```markdown
1. Verify that the page title contains "Welcome"
2. Verify that the success message is visible
3. Verify that the URL contains "/dashboard"
4. Check that the error message contains "Invalid"
```

### Adding Context

#### Preconditions
```markdown
### Preconditions

- User is logged in
- Database contains test data
- Cart has 3 items
```

#### Expected Results
```markdown
### Expected Results

- Form submits successfully
- User receives confirmation email
- Data is saved to database
```

## Example Scenarios

Two complete examples are included:

### 1. Login Tests
```bash
npm run cli all scenarios/login-tests.md
```

Covers:
- Valid credentials
- Invalid credentials
- Empty fields validation

### 2. Shopping Cart Tests
```bash
npm run cli all scenarios/shopping-cart-tests.md
```

Covers:
- Adding products
- Updating quantities
- Removing items

## Understanding the Output

### Generated Tests
Location: `tests/generated/`

Each scenario becomes a separate `.spec.ts` file that you can:
- Run directly with Playwright
- Modify if needed
- Commit to your repository

### Reports
Location: `reports/`

- `results.json` - Raw test results from Playwright
- `report.md` - Human-readable markdown report with:
  - Pass/fail summary
  - Failed test details with errors
  - Execution time
  - Stack traces

## Advanced Usage

### Multiple Scenarios
Run all scenarios in a directory:

```bash
# Generate from all markdown files
for file in scenarios/*.md; do
  npm run cli generate "$file"
done

# Run all tests
npm run cli run
```

### Custom Test Location
```bash
npm run cli generate scenarios/feature.md -o tests/feature
npm run cli run -d tests/feature
```

### Integration with CI/CD
```bash
#!/bin/bash
# ci-test.sh

# Generate tests from scenarios
npm run cli generate scenarios/critical-paths.md

# Run tests
npm run cli run

# Generate report
npm run cli report

# Exit with test status
exit $?
```

## Troubleshooting

### Tests Not Found
- Make sure you've run `generate` before `run`
- Check that the output directory matches

### Selector Issues
The generator uses simple heuristics to convert natural language to selectors. For better results:
- Be specific: "the Login button" not just "button"
- Use keywords: "email input", "password input", "submit button"
- For complex selectors, you can enhance the generator

### Build Errors
```bash
# Clean rebuild
rm -rf dist node_modules
npm install
npm run build
```

## MCP Integration (Future)

The toolkit is designed to integrate with Playwright MCP for:
- AI-powered selector generation
- Smart test step creation
- Context-aware assertions
- Intelligent error fixing

To enable MCP integration, you would:
1. Connect to Playwright MCP server
2. Use AI to enhance selector conversion
3. Leverage AI for test fixing agent

## Tips for the Hackathon

1. **Start Simple**: Begin with basic scenarios to test the workflow
2. **Iterate**: Run `all` command to see end-to-end results quickly
3. **Check Generated Tests**: Review the `.spec.ts` files to understand what's created
4. **Extend as Needed**: The agents are modular - enhance any part you need
5. **Use Verbose Mode**: Add `-v` flag to see detailed progress

## Architecture

```
Scenario (MD) → Reader Agent → Parsed Data
                                    ↓
                            Generator Agent → Test Files (.spec.ts)
                                                      ↓
                                              Runner Agent → Results
                                                      ↓
                                              Fixer Agent → Fixed Tests
                                                      ↓
                                            Reporter Agent → Report (MD)
```

Each agent is independent and can be enhanced or replaced!

## Next Steps

1. Try the example scenarios
2. Write your own scenario
3. Explore the generated test files
4. Customize the agents for your needs
5. Present your results!

Good luck with the hackathon! 🚀
