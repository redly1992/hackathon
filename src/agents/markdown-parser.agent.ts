import { readFile } from 'fs/promises';
import MarkdownIt from 'markdown-it';
import { Agent } from '../agent.js';
import { AgentResult, TestSpec, TestStep } from '../types.js';

interface MarkdownParserInput {
  filePath: string;
}

/**
 * Parses markdown specification files into structured test specifications
 */
export class MarkdownParserAgent extends Agent<MarkdownParserInput, TestSpec> {
  private md: MarkdownIt;
  
  constructor(context: any) {
    super(context);
    this.md = new MarkdownIt();
  }
  
  get name(): string {
    return 'MarkdownParser';
  }
  
  async execute(input: MarkdownParserInput): Promise<AgentResult<TestSpec>> {
    try {
      this.log(`Parsing spec file: ${input.filePath}`);
      
      const content = await readFile(input.filePath, 'utf-8');
      const spec = this.parseMarkdown(content);
      
      this.log(`Parsed spec: ${spec.name} with ${spec.steps.length} steps`);
      
      return {
        success: true,
        data: spec
      };
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private parseMarkdown(content: string): TestSpec {
    const lines = content.split('\n');
    const spec: Partial<TestSpec> = {
      steps: [],
      type: 'custom'
    };
    
    let currentSection = '';
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      // Parse metadata
      if (trimmed.startsWith('# ')) {
        spec.name = trimmed.substring(2).trim();
      } else if (trimmed.startsWith('URL:')) {
        spec.url = trimmed.substring(4).trim();
      } else if (trimmed.startsWith('Type:')) {
        const type = trimmed.substring(5).trim().toLowerCase();
        spec.type = type === 'common' ? 'common' : 'custom';
      } else if (trimmed.startsWith('Description:')) {
        spec.description = trimmed.substring(12).trim();
      }
      
      // Parse steps section
      if (trimmed.startsWith('## Steps') || trimmed.startsWith('## Test Steps')) {
        currentSection = 'steps';
        continue;
      }
      
      // Parse individual steps
      if (currentSection === 'steps' && trimmed.match(/^\d+\./)) {
        const step = this.parseStep(trimmed);
        if (step) {
          spec.steps!.push(step);
        }
      }
    }
    
    // Validation
    if (!spec.name) {
      throw new Error('Spec must have a name (# heading)');
    }
    if (!spec.url) {
      throw new Error('Spec must have a URL');
    }
    
    return spec as TestSpec;
  }
  
  private parseStep(line: string): TestStep | null {
    // Remove step number
    const content = line.replace(/^\d+\.\s*/, '');
    
    // Parse different step formats
    // Example: "Navigate to URL"
    // Example: "Click on selector: .login-button"
    // Example: "Fill input[name='username'] with 'testuser'"
    // Example: "Assert text contains 'Welcome'"
    
    const step: Partial<TestStep> = {
      description: content
    };
    
    // Click action
    if (content.match(/click/i)) {
      step.action = 'click';
      const selectorMatch = content.match(/(?:on|selector:?)\s*(.+)/i);
      if (selectorMatch) {
        step.selector = selectorMatch[1].trim();
      }
    }
    // Fill/Type action
    else if (content.match(/fill|type|enter/i)) {
      step.action = 'fill';
      const fillMatch = content.match(/(.+?)\s+(?:with|value:?)\s+['"](.+)['"]/i);
      if (fillMatch) {
        step.selector = fillMatch[1].trim();
        step.value = fillMatch[2];
      }
    }
    // Assert action
    else if (content.match(/assert|expect|verify/i)) {
      step.action = 'assert';
      const assertMatch = content.match(/(?:text|contains?|equals?):?\s+['"](.+)['"]/i);
      if (assertMatch) {
        step.assertion = assertMatch[1];
      }
    }
    // Navigate action
    else if (content.match(/navigate|go to|visit/i)) {
      step.action = 'navigate';
    }
    // Wait action
    else if (content.match(/wait/i)) {
      step.action = 'wait';
      const waitMatch = content.match(/(\d+)/);
      if (waitMatch) {
        step.value = waitMatch[1];
      }
    }
    // Generic action
    else {
      step.action = 'custom';
    }
    
    return step as TestStep;
  }
}
