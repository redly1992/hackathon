# Quick Reference - Playwright Spec Toolkit

## Installation
```bash
npm install && npm run build
```

## Commands

### Complete Workflow
```bash
npm run cli all scenarios/<file.md> [-v]
```

### Individual Steps
```bash
npm run cli read scenarios/<file.md>      # Parse scenario
npm run cli generate scenarios/<file.md>  # Generate tests
npm run cli run                           # Run tests
npm run cli fix                           # Fix failures
npm run cli report                        # Generate report
```

## Writing Scenarios

### Template
```markdown
# Feature Name

## Test Case Name

### Test Steps
1. Navigate to "URL"
2. Type "text" in the input
3. Click on "button"
4. Verify that condition

### Expected Results
- Result 1
- Result 2
```

### Supported Actions
- Navigate: `Navigate to "https://example.com"`
- Click: `Click on "Login" button`
- Type: `Type "text" in the email input`
- Select: `Select "option" from dropdown`
- Wait: `Wait for element`
- Verify: `Verify that page contains "text"`

## File Locations

| Type | Location |
|------|----------|
| Scenarios | `scenarios/*.md` |
| Generated Tests | `tests/generated/*.spec.ts` |
| Reports | `reports/report.md` |
| Results | `reports/results.json` |

## Agents

1. **scenario-reader.ts** - Parse markdown
2. **test-generator.ts** - Generate tests (MCP-ready)
3. **test-runner.ts** - Execute tests
4. **test-fixer.ts** - Auto-fix (MCP-ready)
5. **reporter.ts** - Create reports

## Examples

```bash
# Example 1: Login tests
npm run cli all scenarios/login-tests.md

# Example 2: Shopping cart
npm run cli all scenarios/shopping-cart-tests.md

# Example 3: Custom output
npm run cli generate scenarios/test.md -o tests/custom

# Example 4: Verbose mode
npm run cli all scenarios/test.md -v
```

## Tips

- Use `-v` flag for detailed output
- Check `tests/generated/` for generated files
- View `reports/report.md` for results
- Scenarios use natural language
- Each agent is independent

## Documentation

- `README.md` - Overview
- `USAGE.md` - Complete guide
- `AGENTS.md` - Architecture
- `HACKATHON.md` - Hackathon info
- `DEMO.md` - Demo script

## Need Help?

```bash
npm run cli --help
npm run cli <command> --help
```
