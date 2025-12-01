import * as fs from 'fs/promises';
import * as path from 'path';
import { marked } from 'marked';

export interface TestStep {
  action: string;
  target?: string;
  value?: string;
  assertion?: string;
}

export interface TestScenario {
  title: string;
  description: string;
  preconditions?: string[];
  steps: TestStep[];
  expectedResults?: string[];
  tags?: string[];
}

export interface ParsedScenario {
  metadata: {
    title: string;
    description: string;
    tags: string[];
  };
  scenarios: TestScenario[];
}

/**
 * Scenario Reader Agent
 * Parses markdown test scenarios into structured data
 */
export async function readScenario(scenarioPath: string, verbose: boolean = false): Promise<ParsedScenario> {
  if (verbose) {
    console.log(`Reading scenario from: ${scenarioPath}`);
  }

  const content = await fs.readFile(scenarioPath, 'utf-8');
  const tokens = marked.lexer(content);

  const result: ParsedScenario = {
    metadata: {
      title: '',
      description: '',
      tags: []
    },
    scenarios: []
  };

  let currentScenario: TestScenario | null = null;
  let inSteps = false;
  let inPreconditions = false;
  let inExpectedResults = false;

  for (const token of tokens) {
    if (token.type === 'heading') {
      const text = token.text.trim();
      
      if (token.depth === 1) {
        // Main title
        result.metadata.title = text;
      } else if (token.depth === 2) {
        // New scenario
        if (currentScenario) {
          result.scenarios.push(currentScenario);
        }
        currentScenario = {
          title: text,
          description: '',
          steps: []
        };
        inSteps = false;
        inPreconditions = false;
        inExpectedResults = false;
      } else if (token.depth === 3) {
        const lowerText = text.toLowerCase();
        if (lowerText.includes('step') || lowerText.includes('test')) {
          inSteps = true;
          inPreconditions = false;
          inExpectedResults = false;
        } else if (lowerText.includes('precondition') || lowerText.includes('setup')) {
          inPreconditions = true;
          inSteps = false;
          inExpectedResults = false;
          if (currentScenario) {
            currentScenario.preconditions = [];
          }
        } else if (lowerText.includes('expected') || lowerText.includes('result')) {
          inExpectedResults = true;
          inSteps = false;
          inPreconditions = false;
          if (currentScenario) {
            currentScenario.expectedResults = [];
          }
        }
      }
    } else if (token.type === 'paragraph') {
      const text = token.text.trim();
      
      if (!currentScenario && !result.metadata.description) {
        result.metadata.description = text;
      } else if (currentScenario && !currentScenario.description && !inSteps) {
        currentScenario.description = text;
      }
    } else if (token.type === 'list') {
      if (currentScenario) {
        for (const item of token.items) {
          const itemText = item.text.trim();
          
          if (inSteps) {
            const step = parseStep(itemText);
            currentScenario.steps.push(step);
          } else if (inPreconditions && currentScenario.preconditions) {
            currentScenario.preconditions.push(itemText);
          } else if (inExpectedResults && currentScenario.expectedResults) {
            currentScenario.expectedResults.push(itemText);
          }
        }
      }
    } else if (token.type === 'code') {
      // Handle code blocks for tags or metadata
      if (token.lang === 'tags' || token.text.startsWith('tags:')) {
        const tags = token.text.replace('tags:', '').split(',').map((t: string) => t.trim());
        if (currentScenario) {
          currentScenario.tags = tags;
        } else {
          result.metadata.tags = tags;
        }
      }
    }
  }

  // Add the last scenario
  if (currentScenario) {
    result.scenarios.push(currentScenario);
  }

  if (verbose) {
    console.log(`Parsed ${result.scenarios.length} scenarios`);
  }

  return result;
}

/**
 * Parse a step string into structured step data
 */
function parseStep(stepText: string): TestStep {
  // Common action patterns
  const patterns = [
    { regex: /navigate to (.+)/i, action: 'navigate', targetGroup: 1 },
    { regex: /go to (.+)/i, action: 'navigate', targetGroup: 1 },
    { regex: /click (?:on |the )?(.+)/i, action: 'click', targetGroup: 1 },
    { regex: /type ['"](.+)['"] (?:in |into |in the )?(.+)/i, action: 'type', valueGroup: 1, targetGroup: 2 },
    { regex: /enter ['"](.+)['"] (?:in |into |in the )?(.+)/i, action: 'type', valueGroup: 1, targetGroup: 2 },
    { regex: /fill ['"](.+)['"] (?:in |into |in the )?(.+)/i, action: 'type', valueGroup: 1, targetGroup: 2 },
    { regex: /select ['"](.+)['"] from (.+)/i, action: 'select', valueGroup: 1, targetGroup: 2 },
    { regex: /verify (?:that )?(.+)/i, action: 'verify', assertionGroup: 1 },
    { regex: /assert (?:that )?(.+)/i, action: 'verify', assertionGroup: 1 },
    { regex: /check (?:that )?(.+)/i, action: 'verify', assertionGroup: 1 },
    { regex: /wait for (.+)/i, action: 'wait', targetGroup: 1 },
    { regex: /hover (?:over |on )?(.+)/i, action: 'hover', targetGroup: 1 },
  ];

  for (const pattern of patterns) {
    const match = stepText.match(pattern.regex);
    if (match) {
      return {
        action: pattern.action,
        target: pattern.targetGroup ? match[pattern.targetGroup] : undefined,
        value: pattern.valueGroup ? match[pattern.valueGroup] : undefined,
        assertion: pattern.assertionGroup ? match[pattern.assertionGroup] : undefined,
      };
    }
  }

  // Default: treat as a generic action
  return {
    action: 'custom',
    target: stepText
  };
}
