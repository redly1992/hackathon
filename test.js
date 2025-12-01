#!/usr/bin/env node
// Quick Test Script for Multi-Agent Workflow

import { execSync } from 'child_process';

console.log('🧪 Testing Multi-Agent Workflow Tool\n');
console.log('═'.repeat(70));

// Test 1: Default workflow (Agent A → Agent B)
console.log('\n📝 Test 1: Sales Data Analysis (Agent A → Agent B)');
console.log('─'.repeat(70));
try {
  execSync('node index.js "Sales data: Q1 revenue $50k, Q2 revenue $75k, Q3 revenue $95k"', {
    stdio: 'inherit',
    cwd: process.cwd()
  });
} catch (error) {
  console.error('❌ Test 1 failed:', error.message);
}

console.log('\n\n');
console.log('═'.repeat(70));
console.log('✅ Test completed! Check the output above.\n');
