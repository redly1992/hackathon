#!/usr/bin/env node

import { Command } from 'commander';
import { readScenario } from './agents/scenario-reader';
import { generateTests } from './agents/test-generator';
import { runTests } from './agents/test-runner';
import { fixTests } from './agents/test-fixer';
import { generateReport } from './agents/reporter';
import chalk from 'chalk';
import * as path from 'path';

const program = new Command();

program
  .name('playspec')
  .description('AI-powered toolkit for generating and running Playwright tests from markdown scenarios')
  .version('1.0.0');

program
  .command('read')
  .description('Read and parse a markdown test scenario')
  .argument('<scenario>', 'Path to the markdown scenario file')
  .option('-v, --verbose', 'Verbose output')
  .action(async (scenario, options) => {
    try {
      console.log(chalk.blue('📖 Reading scenario...'));
      const result = await readScenario(scenario, options.verbose);
      console.log(chalk.green('✅ Scenario parsed successfully'));
      console.log(JSON.stringify(result, null, 2));
    } catch (error) {
      console.error(chalk.red('❌ Error reading scenario:'), error);
      process.exit(1);
    }
  });

program
  .command('generate')
  .description('Generate Playwright tests from markdown scenario')
  .argument('<scenario>', 'Path to the markdown scenario file')
  .option('-o, --output <dir>', 'Output directory for generated tests', 'tests/generated')
  .option('-v, --verbose', 'Verbose output')
  .option('--no-mcp', 'Disable MCP-enhanced generation')
  .action(async (scenario, options) => {
    try {
      console.log(chalk.blue('🔨 Generating tests from scenario...'));
      const scenarioData = await readScenario(scenario, options.verbose);
      const result = await generateTests(
        scenarioData, 
        options.output, 
        options.verbose,
        options.mcp !== false
      );
      console.log(chalk.green(`✅ Tests generated successfully at ${result.outputPath}`));
    } catch (error) {
      console.error(chalk.red('❌ Error generating tests:'), error);
      process.exit(1);
    }
  });

program
  .command('run')
  .description('Run generated Playwright tests')
  .option('-d, --dir <dir>', 'Test directory', 'tests/generated')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    try {
      console.log(chalk.blue('🚀 Running tests...'));
      const result = await runTests(options.dir, options.verbose);
      if (result.success) {
        console.log(chalk.green(`✅ All tests passed (${result.passed}/${result.total})`));
      } else {
        console.log(chalk.yellow(`⚠️  Some tests failed (${result.passed}/${result.total} passed)`));
      }
    } catch (error) {
      console.error(chalk.red('❌ Error running tests:'), error);
      process.exit(1);
    }
  });

program
  .command('fix')
  .description('Analyze and fix failing tests')
  .option('-d, --dir <dir>', 'Test directory', 'tests/generated')
  .option('-r, --report <file>', 'Test results report', 'reports/results.json')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    try {
      console.log(chalk.blue('🔧 Analyzing and fixing tests...'));
      const result = await fixTests(options.dir, options.report, options.verbose);
      console.log(chalk.green(`✅ Fixed ${result.fixedCount} tests`));
    } catch (error) {
      console.error(chalk.red('❌ Error fixing tests:'), error);
      process.exit(1);
    }
  });

program
  .command('report')
  .description('Generate test execution report')
  .option('-i, --input <file>', 'Test results file', 'reports/results.json')
  .option('-o, --output <file>', 'Output report file', 'reports/report.md')
  .option('-v, --verbose', 'Verbose output')
  .action(async (options) => {
    try {
      console.log(chalk.blue('📊 Generating report...'));
      const result = await generateReport(options.input, options.output, options.verbose);
      console.log(chalk.green(`✅ Report generated at ${result.outputPath}`));
    } catch (error) {
      console.error(chalk.red('❌ Error generating report:'), error);
      process.exit(1);
    }
  });

program
  .command('all')
  .description('Run complete workflow: read → generate → run → fix → report')
  .argument('<scenario>', 'Path to the markdown scenario file')
  .option('-o, --output <dir>', 'Output directory for generated tests', 'tests/generated')
  .option('-v, --verbose', 'Verbose output')
  .option('--no-mcp', 'Disable MCP-enhanced generation')
  .action(async (scenario, options) => {
    try {
      console.log(chalk.bold.blue('\n🎯 Starting complete test workflow...\n'));

      // Step 1: Read scenario
      console.log(chalk.blue('Step 1/5: 📖 Reading scenario...'));
      const scenarioData = await readScenario(scenario, options.verbose);
      console.log(chalk.green('✅ Scenario parsed\n'));

      // Step 2: Generate tests
      console.log(chalk.blue('Step 2/5: 🔨 Generating tests...'));
      const genResult = await generateTests(
        scenarioData, 
        options.output, 
        options.verbose,
        options.mcp !== false
      );
      console.log(chalk.green(`✅ Tests generated at ${genResult.outputPath}\n`));

      // Step 3: Run tests
      console.log(chalk.blue('Step 3/5: 🚀 Running tests...'));
      const runResult = await runTests(options.output, options.verbose);
      if (runResult.success) {
        console.log(chalk.green(`✅ All tests passed (${runResult.passed}/${runResult.total})\n`));
      } else {
        console.log(chalk.yellow(`⚠️  Some tests failed (${runResult.passed}/${runResult.total} passed)\n`));
        
        // Step 4: Fix tests (only if there are failures)
        console.log(chalk.blue('Step 4/5: 🔧 Fixing failed tests...'));
        const fixResult = await fixTests(options.output, 'reports/results.json', options.verbose);
        console.log(chalk.green(`✅ Fixed ${fixResult.fixedCount} tests\n`));
        
        // Re-run tests after fixing
        console.log(chalk.blue('Re-running tests after fixes...'));
        const rerunResult = await runTests(options.output, options.verbose);
        console.log(chalk.green(`✅ Tests completed (${rerunResult.passed}/${rerunResult.total} passed)\n`));
      }

      // Step 5: Generate report
      console.log(chalk.blue('Step 5/5: 📊 Generating report...'));
      const reportResult = await generateReport('reports/results.json', 'reports/report.md', options.verbose);
      console.log(chalk.green(`✅ Report generated at ${reportResult.outputPath}\n`));

      console.log(chalk.bold.green('🎉 Workflow completed successfully!\n'));
    } catch (error) {
      console.error(chalk.red('\n❌ Workflow failed:'), error);
      process.exit(1);
    }
  });

program.parse();
