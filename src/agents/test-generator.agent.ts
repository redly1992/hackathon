import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { Agent } from '../agent.js';
import { AgentResult, TestSpec, GeneratedTest } from '../types.js';

/**
 * Generates Playwright test files from test specifications
 */
export class TestGeneratorAgent extends Agent<TestSpec, GeneratedTest> {
  get name(): string {
    return 'TestGenerator';
  }
  
  async execute(input: TestSpec): Promise<AgentResult<GeneratedTest>> {
    try {
      this.log(`Generating test for: ${input.name}`);
      
      const code = this.generatePlaywrightTest(input);
      const fileName = this.sanitizeFileName(input.name);
      const filePath = join(this.context.workDir, 'generated-tests', `${fileName}.spec.ts`);
      
      // Create directory if it doesn't exist
      await mkdir(dirname(filePath), { recursive: true });
      
      // Write test file
      await writeFile(filePath, code, 'utf-8');
      
      this.log(`Generated test file: ${filePath}`);
      
      return {
        success: true,
        data: {
          spec: input,
          filePath,
          code
        }
      };
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private generatePlaywrightTest(spec: TestSpec): string {
    const imports = `import { test, expect } from '@playwright/test';\n\n`;
    
    const testDescription = spec.description 
      ? `/**\n * ${spec.description}\n */\n`
      : '';
    
    const testHeader = `${testDescription}test('${spec.name}', async ({ page }) => {\n`;
    
    const steps = spec.steps.map((step, index) => {
      return this.generateStepCode(step, index);
    }).join('\n');
    
    const testFooter = `});\n`;
    
    return imports + testHeader + steps + testFooter;
  }
  
  private generateStepCode(step: any, index: number): string {
    const indent = '  ';
    let code = '';
    
    // Add comment for step
    if (step.description) {
      code += `${indent}// Step ${index + 1}: ${step.description}\n`;
    }
    
    switch (step.action) {
      case 'navigate':
        code += `${indent}await page.goto('${step.url || ''}');\n`;
        break;
        
      case 'click':
        if (step.selector) {
          code += `${indent}await page.click('${step.selector}');\n`;
        }
        break;
        
      case 'fill':
        if (step.selector && step.value) {
          code += `${indent}await page.fill('${step.selector}', '${step.value}');\n`;
        }
        break;
        
      case 'assert':
        if (step.assertion) {
          code += `${indent}await expect(page.locator('body')).toContainText('${step.assertion}');\n`;
        } else if (step.selector) {
          code += `${indent}await expect(page.locator('${step.selector}')).toBeVisible();\n`;
        }
        break;
        
      case 'wait':
        const timeout = step.value || '1000';
        code += `${indent}await page.waitForTimeout(${timeout});\n`;
        break;
        
      default:
        code += `${indent}// TODO: Implement custom action: ${step.action}\n`;
    }
    
    return code;
  }
  
  private sanitizeFileName(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
}
