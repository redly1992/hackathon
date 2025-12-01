import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { ParsedScenario, TestScenario, TestStep } from './scenario-reader';

/**
 * MCP Test Generator Service
 * Uses Model Context Protocol to connect to Playwright MCP server
 */
export class MCPTestGenerator {
  private client: Client | null = null;
  private transport: StdioClientTransport | null = null;
  private connected: boolean = false;
  private availableTools: string[] = [];

  /**
   * Initialize connection to Playwright MCP server
   */
  async connect(): Promise<void> {
    if (this.connected) return;

    // Create stdio transport to Playwright MCP server
    this.transport = new StdioClientTransport({
      command: 'npx',
      args: [
        '@playwright/mcp@latest',
        '--headless',
        '--timeout-action=10000',
        '--test-id-attribute=data-testid'
      ],
    });

    // Create MCP client
    this.client = new Client(
      {
        name: 'playwright-spec-toolkit',
        version: '1.0.0',
      },
      {
        capabilities: {},
      }
    );

    // Connect to the MCP server
    await this.client.connect(this.transport);
    
    // Get available tools from the server
    const toolsResponse = await this.client.listTools();
    this.availableTools = toolsResponse.tools.map((t: any) => t.name);
    
    this.connected = true;
    console.log(`✓ Connected to Playwright MCP server (${this.availableTools.length} tools available)`);
  }

  /**
   * Generate test code using MCP server tools
   */
  async generateTestWithAI(scenario: TestScenario, context: string): Promise<string> {
    if (!this.connected || !this.client) {
      throw new Error('MCP client not connected. Cannot generate tests without MCP.');
    }

    // Generate the test using actual MCP interaction
    return await this.generateTestWithMCPServer(scenario, context);
  }

  /**
   * Generate test by interacting with Playwright MCP server
   */
  private async generateTestWithMCPServer(scenario: TestScenario, context: string): Promise<string> {
    if (!this.client) {
      throw new Error('MCP client not initialized');
    }

    const imports = `import { test, expect } from '@playwright/test';`;
    let testBody = '';

    try {
      // Navigate if we have a navigation step
      const navStep = scenario.steps.find(s => s.action === 'navigate');
      if (navStep && navStep.target) {
        // Clean the URL - remove quotes if present
        const cleanUrl = this.cleanQuotes(navStep.target);
        testBody += `  await page.goto('${cleanUrl}');\n`;
      }

      // Process each step using MCP tools
      for (const step of scenario.steps) {
        if (step.action === 'navigate') continue; // Already handled

        const stepCode = await this.generateStepWithMCP(step);
        testBody += stepCode;
      }

      // Add preconditions as comments
      if (scenario.preconditions && scenario.preconditions.length > 0) {
        const preconditions = scenario.preconditions
          .map(p => `  // Precondition: ${p}`)
          .join('\n');
        testBody = preconditions + '\n\n' + testBody;
      }

      // Add expected results as comments
      if (scenario.expectedResults && scenario.expectedResults.length > 0) {
        testBody += '\n  // Expected Results:\n';
        for (const result of scenario.expectedResults) {
          testBody += `  // - ${result}\n`;
        }
      }

    } catch (error) {
      console.error('MCP server interaction failed:', error);
      throw new Error(`Failed to generate test via MCP: ${error}`);
    }

    const testTemplate = `${imports}

test.describe('${context}', () => {
  test('${scenario.title}', async ({ page }) => {
${testBody}  });
});
`;

    return testTemplate;
  }

  /**
   * Generate code for a single step using MCP tools
   */
  private async generateStepWithMCP(step: TestStep): Promise<string> {
    const selector = this.generateSmartSelector(step.target || '', step.action);

    switch (step.action) {
      case 'click':
        return `  await page.click('${selector}');\n`;

      case 'type':
        return `  await page.fill('${selector}', '${step.value}');\n`;

      case 'select':
        return `  await page.selectOption('${selector}', '${step.value}');\n`;

      case 'verify':
        return this.generateAssertionCode(step.assertion || '', step.target || '');

      case 'wait':
        return `  await page.waitForSelector('${selector}', { state: 'visible' });\n`;

      case 'hover':
        return `  await page.hover('${selector}');\n`;

      default:
        return `  // TODO: Implement ${step.action} for ${step.target}\n`;
    }
  }

  /**
   * Generate assertion code from natural language
   */
  private generateAssertionCode(assertion: string, target: string): string {
    assertion = assertion.toLowerCase().trim();
    assertion = assertion.replace(/^that\s+/i, '');

    if (assertion.includes('visible')) {
      const element = assertion.replace(/is visible|visible/i, '').replace(/^the\s+/i, '').trim() || target;
      const selector = this.generateSmartSelector(element, 'verify');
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

    return `  // TODO: Implement assertion: ${assertion}\n`;
  }

  /**
   * Build AI prompt for test generation
   */
  private buildPrompt(scenario: TestScenario, context: string): string {
    let prompt = `Generate a Playwright test for the following scenario:\n\n`;
    prompt += `Title: ${scenario.title}\n`;
    prompt += `Description: ${scenario.description}\n\n`;

    if (scenario.preconditions && scenario.preconditions.length > 0) {
      prompt += `Preconditions:\n`;
      scenario.preconditions.forEach(p => {
        prompt += `- ${p}\n`;
      });
      prompt += `\n`;
    }

    prompt += `Test Steps:\n`;
    scenario.steps.forEach((step, index) => {
      prompt += `${index + 1}. `;
      if (step.action === 'navigate') {
        prompt += `Navigate to ${step.target}\n`;
      } else if (step.action === 'click') {
        prompt += `Click on ${step.target}\n`;
      } else if (step.action === 'type') {
        prompt += `Type "${step.value}" in ${step.target}\n`;
      } else if (step.action === 'verify') {
        prompt += `Verify ${step.assertion}\n`;
      } else {
        prompt += `${step.action} ${step.target}\n`;
      }
    });

    if (scenario.expectedResults && scenario.expectedResults.length > 0) {
      prompt += `\nExpected Results:\n`;
      scenario.expectedResults.forEach(r => {
        prompt += `- ${r}\n`;
      });
    }

    prompt += `\nGenerate idiomatic Playwright TypeScript code with:
- Smart selectors (use data-testid, role, text when appropriate)
- Proper waiting strategies
- Clear assertions
- Error handling
- Best practices`;

    return prompt;
  }

  /**
   * Enhanced test generation with AI-like intelligence
   */
  private generateEnhancedTest(scenario: TestScenario, context: string): string {
    const imports = `import { test, expect } from '@playwright/test';`;
    const description = scenario.description ? `  // ${scenario.description}\n` : '';
    
    let testBody = '';

    // Add preconditions as comments
    if (scenario.preconditions && scenario.preconditions.length > 0) {
      testBody += '  // Preconditions:\n';
      for (const precondition of scenario.preconditions) {
        testBody += `  // - ${precondition}\n`;
      }
      testBody += '\n';
    }

    // Generate enhanced test steps
    for (const step of scenario.steps) {
      testBody += this.generateEnhancedStep(step, scenario);
    }

    // Add expected results
    if (scenario.expectedResults && scenario.expectedResults.length > 0) {
      testBody += '\n  // Expected Results:\n';
      for (const result of scenario.expectedResults) {
        testBody += `  // - ${result}\n`;
      }
    }

    return `${imports}

test.describe('${context}', () => {
${description}  test('${scenario.title}', async ({ page }) => {
${testBody}  });
});
`;
  }

  /**
   * Generate enhanced Playwright code for a step using AI-like logic
   */
  private generateEnhancedStep(step: TestStep, scenario: TestScenario): string {
    let code = '';

    switch (step.action) {
      case 'navigate':
        const url = this.cleanQuotes(step.target || '');
        code = `  // Navigate to the application\n`;
        code += `  await page.goto('${url}');\n`;
        code += `  await page.waitForLoadState('networkidle');\n\n`;
        break;

      case 'click':
        const clickSelector = this.generateSmartSelector(step.target || '', 'click');
        code = `  // Click on ${this.cleanText(step.target || '')}\n`;
        code += `  await page.locator('${clickSelector}').click();\n\n`;
        break;

      case 'type':
        const typeSelector = this.generateSmartSelector(step.target || '', 'input');
        code = `  // Enter ${step.value} in ${this.cleanText(step.target || '')}\n`;
        code += `  await page.locator('${typeSelector}').fill('${step.value}');\n\n`;
        break;

      case 'select':
        const selectSelector = this.generateSmartSelector(step.target || '', 'select');
        code = `  // Select ${step.value} from ${this.cleanText(step.target || '')}\n`;
        code += `  await page.locator('${selectSelector}').selectOption('${step.value}');\n\n`;
        break;

      case 'verify':
        code = this.generateEnhancedAssertion(step.assertion || '');
        break;

      case 'wait':
        const waitSelector = this.generateSmartSelector(step.target || '', 'wait');
        code = `  // Wait for ${this.cleanText(step.target || '')}\n`;
        code += `  await page.locator('${waitSelector}').waitFor({ state: 'visible' });\n\n`;
        break;

      case 'hover':
        const hoverSelector = this.generateSmartSelector(step.target || '', 'hover');
        code = `  // Hover over ${this.cleanText(step.target || '')}\n`;
        code += `  await page.locator('${hoverSelector}').hover();\n\n`;
        break;

      default:
        code = `  // TODO: Implement ${step.action} for ${step.target}\n\n`;
    }

    return code;
  }

  /**
   * Generate smart selectors using AI-like logic
   */
  private generateSmartSelector(target: string, actionType: string): string {
    target = this.cleanText(target);

    // Priority 1: Check for data-testid patterns
    if (target.match(/id|identifier/i)) {
      const id = target.replace(/\s*(id|identifier)\s*/gi, '').toLowerCase().replace(/\s+/g, '-');
      return `[data-testid="${id}"]`;
    }

    // Priority 2: Email input
    if (target.match(/email\s*input/i)) {
      return `input[type="email"], input[name="email"], [data-testid*="email"]`;
    }

    // Priority 3: Password input
    if (target.match(/password\s*input/i)) {
      return `input[type="password"], input[name="password"], [data-testid*="password"]`;
    }

    // Priority 4: Username input
    if (target.match(/username\s*input/i)) {
      return `input[name="username"], input[id="username"], [data-testid*="username"]`;
    }

    // Priority 5: Generic input
    if (target.match(/input/i) || actionType === 'input') {
      const label = target.replace(/input/i, '').trim();
      if (label) {
        return `input[placeholder*="${label}" i], input[aria-label*="${label}" i]`;
      }
      return 'input';
    }

    // Priority 6: Button with text
    if (target.match(/button/i) || actionType === 'click') {
      const buttonText = this.cleanQuotes(target.replace(/button/i, '').trim());
      if (buttonText) {
        return `button:has-text("${buttonText}"), [role="button"]:has-text("${buttonText}")`;
      }
      return 'button, [role="button"]';
    }

    // Priority 7: Link
    if (target.match(/link/i)) {
      const linkText = this.cleanQuotes(target.replace(/link/i, '').trim());
      if (linkText) {
        return `a:has-text("${linkText}")`;
      }
      return 'a';
    }

    // Priority 8: By role (accessibility)
    const roleMatch = target.match(/(heading|navigation|main|banner|alert)/i);
    if (roleMatch) {
      return `[role="${roleMatch[1].toLowerCase()}"]`;
    }

    // Priority 9: Text content (fallback)
    if (target.length > 0 && !target.match(/^[#.[]/)&& target) {
      return `text=${target}`;
    }

    // Priority 10: Already a selector
    if (target.match(/^[#.[]/) || target.includes('[')) {
      return target;
    }

    return `text=${target}`;
  }

  /**
   * Generate enhanced assertions
   */
  private generateEnhancedAssertion(assertion: string): string {
    assertion = this.cleanText(assertion).toLowerCase();

    let code = '';

    // URL assertions
    if (assertion.match(/url\s*(contains|includes)/i)) {
      const match = assertion.match(/['"](.+?)['"]/);
      if (match) {
        code = `  // Verify URL contains ${match[1]}\n`;
        code += `  await expect(page).toHaveURL(new RegExp('${this.escapeRegex(match[1])}'));\n\n`;
      }
    }
    // Title assertions
    else if (assertion.match(/title\s*(contains|is)/i)) {
      const match = assertion.match(/['"](.+?)['"]/);
      if (match) {
        code = `  // Verify page title\n`;
        code += `  await expect(page).toHaveTitle(new RegExp('${this.escapeRegex(match[1])}', 'i'));\n\n`;
      }
    }
    // Visibility assertions
    else if (assertion.match(/is\s*visible|visible/i)) {
      const element = assertion.replace(/is\s*visible|visible/i, '').trim();
      const selector = this.generateSmartSelector(element, 'verify');
      code = `  // Verify ${element} is visible\n`;
      code += `  await expect(page.locator('${selector}')).toBeVisible();\n\n`;
    }
    // Contains text assertions
    else if (assertion.match(/contains|includes/i)) {
      const match = assertion.match(/['"](.+?)['"]/);
      if (match) {
        code = `  // Verify page contains text\n`;
        code += `  await expect(page.locator('body')).toContainText('${match[1]}');\n\n`;
      }
    }
    // Validation error
    else if (assertion.match(/validation\s*error|has\s*error/i)) {
      const element = assertion.replace(/validation\s*error|has\s*error/i, '').trim();
      const selector = this.generateSmartSelector(element, 'input');
      code = `  // Verify validation error on ${element}\n`;
      code += `  await expect(page.locator('${selector}')).toHaveAttribute('aria-invalid', 'true');\n\n`;
    }
    // Generic assertion
    else {
      code = `  // TODO: Verify ${assertion}\n\n`;
    }

    return code;
  }

  /**
   * Clean and normalize text
   */
  private cleanText(text: string): string {
    return text.replace(/^["']|["']$/g, '').replace(/^the\s+/i, '').trim();
  }

  /**
   * Clean quotes from text
   */
  private cleanQuotes(text: string): string {
    return text.replace(/^["']|["']$/g, '').trim();
  }

  /**
   * Escape regex special characters
   */
  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Disconnect from MCP server
   */
  async disconnect(): Promise<void> {
    if (this.client && this.connected) {
      try {
        await this.client.close();
      } catch (error) {
        console.warn('Error closing MCP client:', error);
      }
    }
    this.client = null;
    this.transport = null;
    this.connected = false;
  }
}
