#!/usr/bin/env node

import { execSync } from 'child_process';
import { readFileSync, readdirSync, writeFileSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { tmpdir } from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get all agent definitions from the agents folder
function getAgents() {
  const agentsDir = join(__dirname, 'agents');
  try {
    const files = readdirSync(agentsDir).filter(f => f.endsWith('.md'));
    return files.map(file => ({
      name: file.replace('.md', ''),
      path: join(agentsDir, file),
      description: readFileSync(join(agentsDir, file), 'utf-8')
    }));
  } catch (error) {
    console.error('Error reading agents directory:', error.message);
    return [];
  }
}

// Execute copilot with a specific agent context
function executeCopilot(agentDescription, userInput) {
  const prompt = `${agentDescription}\n\n---\n\nUser Input: ${userInput}`;
  
  // Write prompt to a temp file
  const tempDir = tmpdir();
  const promptFile = join(tempDir, `copilot-prompt-${Date.now()}.txt`);
  const scriptFile = join(tempDir, `copilot-script-${Date.now()}.ps1`);
  
  try {
    writeFileSync(promptFile, prompt, 'utf-8');
    
    // Convert Windows paths to PowerShell format
    const psPromptPath = promptFile.replace(/\\/g, '/');
    
    // Create a PowerShell script that properly handles the prompt
    const psScript = `
$prompt = Get-Content -Path '${psPromptPath}' -Raw
# Call copilot with the prompt as a single argument using call operator and array
& copilot --allow-all-tools --prompt $prompt
`.trim();
    
    writeFileSync(scriptFile, psScript, 'utf-8');
    const psScriptPath = scriptFile.replace(/\\/g, '/');
    
    const output = execSync(`powershell.exe -ExecutionPolicy Bypass -File "${psScriptPath}"`, {
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024,
      timeout: 120000
    });
    
    return output.trim();
  } catch (error) {
    throw new Error(`Copilot CLI failed: ${error.message}\n${error.stderr || ''}`);
  } finally {
    // Clean up temp files
    try {
      unlinkSync(promptFile);
      unlinkSync(scriptFile);
    } catch (e) {
      // Ignore cleanup errors
    }
  }
}

// Main workflow function
function runMultiAgentWorkflow(userInput, agentNames = ['agent-a', 'agent-b']) {
  console.log('🤖 Multi-Agent Workflow Starting...\n');
  console.log('=' .repeat(60));
  
  const agents = getAgents();
  
  if (agents.length === 0) {
    console.error('❌ No agents found in the agents/ directory');
    process.exit(1);
  }

  // Filter agents based on provided names
  const selectedAgents = agentNames.map(name => {
    const agent = agents.find(a => a.name === name);
    if (!agent) {
      console.error(`❌ Agent "${name}" not found`);
      process.exit(1);
    }
    return agent;
  });

  let currentInput = userInput;

  for (let i = 0; i < selectedAgents.length; i++) {
    const agent = selectedAgents[i];
    console.log(`\n📋 Executing Agent: ${agent.name.toUpperCase()}`);
    console.log('-'.repeat(60));
    console.log(`Input: ${currentInput.substring(0, 100)}${currentInput.length > 100 ? '...' : ''}`);
    console.log('\n⏳ Processing...\n');

    try {
      const output = executeCopilot(agent.description, currentInput);
      console.log(`✅ ${agent.name.toUpperCase()} Output:`);
      console.log(output);
      console.log('\n' + '='.repeat(60));

      // The output becomes the input for the next agent
      // Truncate if too long to avoid argument limits
      currentInput = output.length > 2000 ? output.substring(0, 2000) + '\n\n[Output truncated...]' : output;
    } catch (error) {
      console.error(`❌ Error executing ${agent.name}:`, error.message);
      process.exit(1);
    }
  }

  console.log('\n✨ Multi-Agent Workflow Completed!\n');
  return currentInput;
}

// CLI Interface
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log(`
Multi-Agent Workflow Tool
==========================

Usage: 
  node index.js "<user-input>" [agent-names...]
  node index.js --generate-test <scenario-file> [--agent agent-names...]

Examples:
  node index.js "Analyze sales: Q1=100, Q2=150, Q3=200"
  node index.js "Summarize this data" agent-a agent-b
  node index.js --generate-test scenarios/search-test.md
  node index.js --generate-test scenarios/search-test.md --agent agent-a

Available Agents:
${getAgents().map(a => `  - ${a.name}`).join('\n')}
  `);
  process.exit(0);
}

// Parse arguments
let userInput;
let agentNames = [];

if (args[0] === '--generate-test') {
  // Handle --generate-test flag
  if (!args[1]) {
    console.error('❌ Error: --generate-test requires a scenario file path');
    process.exit(1);
  }
  
  const scenarioFile = args[1];
  try {
    userInput = readFileSync(scenarioFile, 'utf-8');
    console.log(`📄 Loaded scenario from: ${scenarioFile}\n`);
  } catch (error) {
    console.error(`❌ Error reading scenario file "${scenarioFile}":`, error.message);
    process.exit(1);
  }
  
  // Check for --agent flag
  const agentIndex = args.indexOf('--agent');
  if (agentIndex !== -1) {
    agentNames = args.slice(agentIndex + 1);
  } else {
    // Default to all agents in the agents folder
    const availableAgents = getAgents();
    agentNames = availableAgents.map(a => a.name);
  }
} else {
  // Original behavior: direct input
  userInput = args[0];
  agentNames = args.slice(1);
}

// Run the workflow
try {
  runMultiAgentWorkflow(
    userInput, 
    agentNames.length > 0 ? agentNames : ['agent-a', 'agent-b']
  );
} catch (error) {
  console.error('Fatal error:', error);
  process.exit(1);
}
