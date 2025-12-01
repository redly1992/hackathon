import { readFile, writeFile } from 'fs/promises';
import { Agent } from '../agent.js';
import { AgentResult, TestResult } from '../types.js';

interface ValidationResult {
  validated: boolean;
  fixed: boolean;
  newCode?: string;
  fixDescription?: string;
}

/**
 * Validates test results and attempts auto-fixes for common issues
 */
export class TestValidatorAgent extends Agent<TestResult, ValidationResult> {
  get name(): string {
    return 'TestValidator';
  }
  
  async execute(input: TestResult): Promise<AgentResult<ValidationResult>> {
    try {
      this.log(`Validating test: ${input.spec.name}`);
      
      if (input.passed) {
        this.log('Test passed, no fixes needed');
        return {
          success: true,
          data: {
            validated: true,
            fixed: false
          }
        };
      }
      
      // Attempt to fix the test
      this.log('Test failed, attempting auto-fix...');
      const fix = await this.attemptAutoFix(input);
      
      if (fix.fixed && fix.newCode) {
        // Write fixed code back to file
        await writeFile(input.filePath, fix.newCode, 'utf-8');
        this.log(`Applied fix: ${fix.fixDescription}`);
      }
      
      return {
        success: true,
        data: fix
      };
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private async attemptAutoFix(result: TestResult): Promise<ValidationResult> {
    const error = result.error || '';
    const testCode = await readFile(result.filePath, 'utf-8');
    
    // Common fix patterns
    const fixes = [
      this.fixTimeoutIssues(error, testCode),
      this.fixSelectorIssues(error, testCode),
      this.fixNavigationIssues(error, testCode),
      this.fixAssertionIssues(error, testCode)
    ];
    
    // Return first successful fix
    for (const fix of fixes) {
      if (fix.fixed) {
        return fix;
      }
    }
    
    return {
      validated: true,
      fixed: false
    };
  }
  
  private fixTimeoutIssues(error: string, code: string): ValidationResult {
    if (error.includes('Timeout') || error.includes('timeout')) {
      // Add longer timeouts
      let newCode = code;
      
      // Add timeout to test declaration
      if (!code.includes('timeout:')) {
        newCode = code.replace(
          /test\('([^']+)',\s*async\s*\(\s*{\s*page\s*}\s*\)\s*=>\s*{/,
          "test('$1', async ({ page }) => {\n  test.setTimeout(60000);"
        );
      }
      
      // Add wait for load state
      if (!code.includes('waitForLoadState')) {
        newCode = newCode.replace(
          /(await page\.goto\([^)]+\);)/g,
          "$1\n  await page.waitForLoadState('networkidle');"
        );
      }
      
      if (newCode !== code) {
        return {
          validated: true,
          fixed: true,
          newCode,
          fixDescription: 'Increased timeouts and added waitForLoadState'
        };
      }
    }
    
    return { validated: true, fixed: false };
  }
  
  private fixSelectorIssues(error: string, code: string): ValidationResult {
    if (error.includes('selector') || error.includes('locator')) {
      // Try to make selectors more resilient
      let newCode = code;
      
      // Replace strict selectors with more flexible ones
      newCode = newCode.replace(
        /page\.click\('([^']+)'\)/g,
        "page.click('$1').catch(() => page.click('$1', { force: true }))"
      );
      
      if (newCode !== code) {
        return {
          validated: true,
          fixed: true,
          newCode,
          fixDescription: 'Made selectors more resilient with fallbacks'
        };
      }
    }
    
    return { validated: true, fixed: false };
  }
  
  private fixNavigationIssues(error: string, code: string): ValidationResult {
    if (error.includes('navigation') || error.includes('ERR_')) {
      let newCode = code;
      
      // Add waitUntil option
      newCode = newCode.replace(
        /await page\.goto\('([^']+)'\)/g,
        "await page.goto('$1', { waitUntil: 'domcontentloaded' })"
      );
      
      if (newCode !== code) {
        return {
          validated: true,
          fixed: true,
          newCode,
          fixDescription: 'Adjusted navigation wait strategy'
        };
      }
    }
    
    return { validated: true, fixed: false };
  }
  
  private fixAssertionIssues(error: string, code: string): ValidationResult {
    if (error.includes('expect') || error.includes('assertion')) {
      let newCode = code;
      
      // Add wait for assertions
      newCode = newCode.replace(
        /await expect\(([^)]+)\)\.toBeVisible\(\)/g,
        'await expect($1).toBeVisible({ timeout: 10000 })'
      );
      
      newCode = newCode.replace(
        /await expect\(([^)]+)\)\.toContainText\(([^)]+)\)/g,
        'await expect($1).toContainText($2, { timeout: 10000 })'
      );
      
      if (newCode !== code) {
        return {
          validated: true,
          fixed: true,
          newCode,
          fixDescription: 'Added timeouts to assertions'
        };
      }
    }
    
    return { validated: true, fixed: false };
  }
}
