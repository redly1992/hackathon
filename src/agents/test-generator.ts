import * as fs from 'fs/promises';
import * as path from 'path';
import { ParsedScenario, TestScenario, TestStep } from './scenario-reader';
import { MCPTestGenerator } from './mcp-generator';

/**
 * Test Generator Agent
 * Generates Playwright test files from parsed scenarios
 * Uses Model Context Protocol (MCP) for AI-powered generation when available
 */
export async function generateTests(
  scenarioData: ParsedScenario,
  outputDir: string,
  verbose: boolean = false,
  useMCP: boolean = true
): Promise<{ outputPath: string; filesGenerated: number }> {
  if (verbose) {
    console.log(`Generating tests to: ${outputDir}`);
    if (useMCP) {
      console.log(`Using MCP-enhanced generation`);
    }
  }

  // Create output directory
  await fs.mkdir(outputDir, { recursive: true });

  // Initialize MCP generator if requested
  let mcpGenerator: MCPTestGenerator | null = null;
  if (useMCP) {
    mcpGenerator = new MCPTestGenerator();
    await mcpGenerator.connect();
    if (verbose) {
      console.log('✓ MCP generator connected');
    }
    // MCP is now required - no fallback
    if (!mcpGenerator) {
      throw new Error('Failed to initialize MCP generator');
    }
  }

  let filesGenerated = 0;

  try {
    for (const scenario of scenarioData.scenarios) {
      let testContent: string;
      
      // Generate using MCP or fallback to rule-based
      if (mcpGenerator) {
        // MCP generation - throw error on failure
        testContent = await mcpGenerator.generateTestWithAI(
          scenario,
          scenarioData.metadata.title
        );
        if (verbose) {
          console.log(`Generated (MCP): ${scenario.title}`);
        }
      } else {
        // Rule-based generation (when --no-mcp is used)
        testContent = await generateTestFile(scenario, scenarioData.metadata.title);
        if (verbose) {
          console.log(`Generated (rule-based): ${scenario.title}`);
        }
      }

      const fileName = sanitizeFileName(scenario.title) + '.spec.ts';
      const filePath = path.join(outputDir, fileName);

      await fs.writeFile(filePath, testContent);
      filesGenerated++;

      if (verbose && !mcpGenerator) {
        console.log(`Generated: ${fileName}`);
      }
    }
  } finally {
    // Clean up MCP connection
    if (mcpGenerator) {
      await mcpGenerator.disconnect();
    }
  }

  return {
    outputPath: outputDir,
    filesGenerated
  };
}

/**
 * Generate a complete Playwright test file from a scenario
 * This uses rule-based generation, but could be enhanced with MCP for AI generation
 */
async function generateTestFile(scenario: TestScenario, suiteTitle: string): Promise<string> {
  const imports = `import { test, expect } from '@playwright/test';`;
  
  const testName = scenario.title;
  const description = scenario.description ? `// ${scenario.description}\n` : '';
  
  let testBody = '';

  // Add preconditions if any
  if (scenario.preconditions && scenario.preconditions.length > 0) {
    testBody += '  // Preconditions\n';
    for (const precondition of scenario.preconditions) {
      testBody += `  // - ${precondition}\n`;
    }
    testBody += '\n';
  }

  // Generate test steps
  for (const step of scenario.steps) {
    testBody += generateStepCode(step);
  }

  // Add expected results as comments
  if (scenario.expectedResults && scenario.expectedResults.length > 0) {
    testBody += '\n  // Expected Results:\n';
    for (const result of scenario.expectedResults) {
      testBody += `  // - ${result}\n`;
    }
  }

  const testTemplate = `${imports}

test.describe('${suiteTitle}', () => {
  ${description}test('${testName}', async ({ page }) => {
${testBody}  });
});
`;

  return testTemplate;
}

/**
 * Generate Playwright code for a single test step
 */
function generateStepCode(step: TestStep): string {
  let code = '';

  switch (step.action) {
    case 'navigate':
      code = `  await page.goto('${step.target}');\n`;
      break;

    case 'click':
      const selector = convertToSelector(step.target || '');
      code = `  await page.click('${selector}');\n`;
      break;

    case 'type':
      const typeSelector = convertToSelector(step.target || '');
      code = `  await page.fill('${typeSelector}', '${step.value}');\n`;
      break;

    case 'select':
      const selectSelector = convertToSelector(step.target || '');
      code = `  await page.selectOption('${selectSelector}', '${step.value}');\n`;
      break;

    case 'verify':
      code = generateAssertion(step.assertion || '');
      break;

    case 'wait':
      const waitSelector = convertToSelector(step.target || '');
      code = `  await page.waitForSelector('${waitSelector}');\n`;
      break;

    case 'hover':
      const hoverSelector = convertToSelector(step.target || '');
      code = `  await page.hover('${hoverSelector}');\n`;
      break;

    case 'custom':
      code = `  // TODO: Implement custom action: ${step.target}\n`;
      break;

    default:
      code = `  // TODO: Implement action '${step.action}': ${step.target}\n`;
  }

  return code;
}

/**
 * Convert natural language target to CSS selector
 * This is a simple implementation - MCP could make this much smarter
 */
function convertToSelector(target: string): string {
  // Remove quotes if present
  target = target.replace(/^["']|["']$/g, '').trim();

  // Handle "the X" pattern
  target = target.replace(/^the\s+/i, '');

  // Common patterns
  if (target.toLowerCase().includes('button')) {
    const buttonText = target.replace(/button/i, '').trim();
    if (buttonText) {
      return `button:has-text("${buttonText}")`;
    }
    return 'button';
  }

  if (target.toLowerCase().includes('link')) {
    const linkText = target.replace(/link/i, '').trim();
    if (linkText) {
      return `a:has-text("${linkText}")`;
    }
    return 'a';
  }

  if (target.toLowerCase().includes('email input')) {
    return 'input[type="email"], input[name="email"], input[id="email"]';
  }

  if (target.toLowerCase().includes('password input')) {
    return 'input[type="password"], input[name="password"], input[id="password"]';
  }

  if (target.toLowerCase().includes('username')) {
    return 'input[name="username"], input[id="username"]';
  }

  if (target.toLowerCase().includes('input')) {
    return 'input';
  }

  // Check if it's already a selector (has #, ., [, etc.)
  if (target.match(/^[#.[]/) || target.includes('[')) {
    return target;
  }

  // If it looks like a URL, return as-is
  if (target.match(/^https?:\/\//)) {
    return target;
  }

  // Try to use it as text content
  return `text=${target}`;
}

/**
 * Generate assertion code from natural language
 */
function generateAssertion(assertion: string): string {
  assertion = assertion.toLowerCase().trim();

  // Remove "that" if present
  assertion = assertion.replace(/^that\s+/i, '');

  if (assertion.includes('visible')) {
    const element = assertion.replace(/is visible|visible/i, '').replace(/^the\s+/i, '').trim();
    const selector = convertToSelector(element);
    return `  await expect(page.locator('${selector}')).toBeVisible();\n`;
  }

  if (assertion.includes('url contains') || assertion.includes('page url contains')) {
    const match = assertion.match(/contains\s+['"](.+)['"]/);
    if (match) {
      return `  await expect(page).toHaveURL(new RegExp('${match[1].replace(/\//g, '\\/')}'));\n`;
    }
  }

  if (assertion.includes('contains') || assertion.includes('includes')) {
    const match = assertion.match(/contains\s+['"](.+)['"]/);
    if (match) {
      return `  await expect(page.locator('body')).toContainText('${match[1]}');\n`;
    }
  }

  if (assertion.includes('url')) {
    const match = assertion.match(/['"](.+)['"]/);
    if (match) {
      return `  await expect(page).toHaveURL('${match[1]}');\n`;
    }
  }

  if (assertion.includes('title')) {
    const match = assertion.match(/['"](.+)['"]/);
    if (match) {
      return `  await expect(page).toHaveTitle('${match[1]}');\n`;
    }
  }

  if (assertion.includes('validation error') || assertion.includes('has validation error')) {
    const element = assertion.replace(/has validation error|validation error/i, '').replace(/^the\s+/i, '').trim();
    const selector = convertToSelector(element);
    return `  await expect(page.locator('${selector}')).toHaveAttribute('aria-invalid', 'true');\n`;
  }

  // Generic assertion
  return `  // TODO: Implement assertion: ${assertion}\n`;
}

/**
 * Sanitize scenario title to valid filename
 */
function sanitizeFileName(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
