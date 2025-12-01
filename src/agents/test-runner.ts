import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs/promises';

const execAsync = promisify(exec);

export interface TestResult {
  success: boolean;
  total: number;
  passed: number;
  failed: number;
  output: string;
}

/**
 * Test Runner Agent
 * Executes Playwright tests and collects results
 */
export async function runTests(testDir: string, verbose: boolean = false): Promise<TestResult> {
  if (verbose) {
    console.log(`Running tests in: ${testDir}`);
  }

  try {
    // Check if test directory exists
    await fs.access(testDir);

    // Run Playwright tests
    const { stdout, stderr } = await execAsync('npx playwright test', {
      cwd: process.cwd(),
      env: { ...process.env, CI: 'true' }
    });

    const output = stdout + stderr;
    const result = parseTestOutput(output);

    if (verbose) {
      console.log(output);
    }

    return result;
  } catch (error: any) {
    // Playwright returns exit code 1 when tests fail
    const output = (error.stdout || '') + (error.stderr || '');
    
    if (verbose) {
      console.log(output);
    }

    const result = parseTestOutput(output);
    
    // If we got valid test results, return them
    if (result.total > 0) {
      return result;
    }

    // Otherwise, it's a real error
    throw new Error(`Failed to run tests: ${error.message}\n${output}`);
  }
}

/**
 * Parse Playwright test output to extract results
 */
function parseTestOutput(output: string): TestResult {
  let total = 0;
  let passed = 0;
  let failed = 0;

  // Try to find summary line like "5 passed (5.2s)"
  const passedMatch = output.match(/(\d+)\s+passed/i);
  if (passedMatch) {
    passed = parseInt(passedMatch[1], 10);
    total += passed;
  }

  // Look for failed tests
  const failedMatch = output.match(/(\d+)\s+failed/i);
  if (failedMatch) {
    failed = parseInt(failedMatch[1], 10);
    total += failed;
  }

  // Look for skipped tests
  const skippedMatch = output.match(/(\d+)\s+skipped/i);
  if (skippedMatch) {
    total += parseInt(skippedMatch[1], 10);
  }

  return {
    success: failed === 0 && total > 0,
    total,
    passed,
    failed,
    output
  };
}
