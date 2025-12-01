# Contributing to Spec-Kit AI

Thank you for your interest in contributing! This guide will help you add features, fix bugs, and improve the toolkit.

## 🌟 Ways to Contribute

1. **Add new agents** - Extend functionality
2. **Improve auto-fix patterns** - Better error handling
3. **Add test actions** - Support more Playwright features
4. **Improve documentation** - Help others understand
5. **Report bugs** - Help us improve quality
6. **Suggest features** - Share your ideas

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- TypeScript knowledge
- Playwright familiarity (helpful)
- Git

### Setup Development Environment

```bash
# Clone and setup
git clone <repository>
cd hackathon

# Install dependencies
npm install

# Build
npm run build

# Watch mode for development
npm run dev
```

## 📝 Development Workflow

### 1. Create a Feature Branch
```bash
git checkout -b feature/my-new-agent
```

### 2. Make Changes
Follow the patterns in existing code.

### 3. Test Your Changes
```bash
# Build
npm run build

# Test with examples
npm start run -d ./examples -v
```

### 4. Document Your Changes
- Update README.md if needed
- Add examples
- Update CHANGELOG.md

### 5. Commit
```bash
git add .
git commit -m "feat: add new agent for X"
```

## 🤖 Adding a New Agent

### Step 1: Create Agent File
Create `src/agents/my-agent.agent.ts`:

```typescript
import { Agent } from '../agent.js';
import { AgentResult } from '../types.js';

interface MyInput {
  data: string;
}

interface MyOutput {
  result: string;
}

export class MyAgent extends Agent<MyInput, MyOutput> {
  get name(): string {
    return 'MyAgent';
  }
  
  async execute(input: MyInput): Promise<AgentResult<MyOutput>> {
    try {
      this.log(`Processing: ${input.data}`);
      
      // Your logic here
      const result = this.process(input.data);
      
      return {
        success: true,
        data: { result }
      };
    } catch (error: any) {
      this.logError(error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private process(data: string): string {
    // Implementation
    return data.toUpperCase();
  }
}
```

### Step 2: Register Agent
Add to `src/cli.ts`:

```typescript
import { MyAgent } from './agents/my-agent.agent.js';

agentRegistry.register('MyAgent', MyAgent);
```

### Step 3: Export Agent
Add to `src/index.ts`:

```typescript
export { MyAgent } from './agents/my-agent.agent.js';
```

### Step 4: Add CLI Command (Optional)
Add to `src/cli.ts`:

```typescript
program
  .command('my-command <input>')
  .description('Run my custom agent')
  .action(async (input, options) => {
    const agent = new MyAgent(context);
    const result = await agent.execute({ data: input });
    console.log(result);
  });
```

### Step 5: Document
Add to EXTENDING.md and update README.md

## 🔧 Adding New Test Actions

### Step 1: Update Parser
Edit `src/agents/markdown-parser.agent.ts`:

```typescript
private parseStep(line: string): TestStep | null {
  // Add your action pattern
  if (content.match(/hover/i)) {
    step.action = 'hover';
    const match = content.match(/selector:?\s*(.+)/i);
    if (match) {
      step.selector = match[1].trim();
    }
  }
  // ... rest of patterns
}
```

### Step 2: Update Generator
Edit `src/agents/test-generator.agent.ts`:

```typescript
private generateStepCode(step: any, index: number): string {
  // Add your code generation
  switch (step.action) {
    case 'hover':
      if (step.selector) {
        code += `${indent}await page.hover('${step.selector}');\n`;
      }
      break;
    // ... other cases
  }
}
```

### Step 3: Update Template
Add to `SPEC_TEMPLATE.md`:

```markdown
### Hover Actions
- `Hover over selector: .menu-item`
```

## 🛠️ Improving Auto-Fix

Edit `src/agents/test-validator.agent.ts`:

```typescript
private fixMyIssue(error: string, code: string): ValidationResult {
  if (error.includes('my-error-pattern')) {
    let newCode = code;
    
    // Apply transformation
    newCode = newCode.replace(/old-pattern/g, 'new-pattern');
    
    if (newCode !== code) {
      return {
        validated: true,
        fixed: true,
        newCode,
        fixDescription: 'Fixed my issue'
      };
    }
  }
  
  return { validated: true, fixed: false };
}
```

Add to the fix chain in `attemptAutoFix()`.

## 📚 Code Style

### TypeScript Guidelines
- Use strict typing
- No `any` unless necessary (use `unknown`)
- Prefer interfaces over types
- Use async/await over promises
- Document public APIs

### File Organization
- One class per file
- Named exports
- Import order: external, internal, types

### Naming Conventions
- Classes: PascalCase (e.g., `MyAgent`)
- Files: kebab-case (e.g., `my-agent.agent.ts`)
- Variables: camelCase (e.g., `myVariable`)
- Constants: UPPER_CASE (e.g., `MAX_RETRIES`)

### Comments
- Use JSDoc for public APIs
- Explain "why" not "what"
- Keep comments updated

Example:
```typescript
/**
 * Parses markdown test specifications into structured format
 * @param filePath - Absolute path to markdown file
 * @returns Parsed test specification
 */
async parse(filePath: string): Promise<TestSpec>
```

## 🧪 Testing

### Manual Testing
```bash
# Test with examples
npm start run -d ./examples -v

# Test single spec
npm start parse examples/login.md
npm start generate examples/login.md
```

### Integration Testing
Create a test spec in `test-specs/` and run:
```bash
npm start run -d ./test-specs -v
```

## 📖 Documentation

### What to Document
- New agents: Add to README.md and EXTENDING.md
- New actions: Add to SPEC_TEMPLATE.md
- Breaking changes: Update CHANGELOG.md
- Examples: Add to examples/

### Documentation Style
- Clear and concise
- Include code examples
- Use emojis sparingly
- Keep consistent formatting

## 🐛 Reporting Bugs

### Bug Report Template
```markdown
**Description**
Clear description of the bug

**To Reproduce**
1. Create spec with...
2. Run command...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happened

**Environment**
- OS: Windows/Mac/Linux
- Node version: X.X.X
- Spec-Kit version: X.X.X

**Spec File**
```markdown
[Include your spec file]
```

**Error Output**
```
[Include error message]
```
```

## 💡 Feature Requests

### Feature Request Template
```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why is this needed?

**Proposed Implementation**
How might this work?

**Alternatives Considered**
Other approaches?
```

## ✅ Pull Request Checklist

- [ ] Code follows style guidelines
- [ ] Tests pass (`npm start run -d ./examples`)
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Examples added (if applicable)
- [ ] No TypeScript errors (`npm run build`)
- [ ] Commit messages are clear

## 🎯 Commit Messages

Follow conventional commits:

```
feat: add screenshot agent
fix: correct timeout handling in validator
docs: update EXTENDING.md with new examples
refactor: simplify parser logic
test: add test specs for edge cases
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

## 📞 Getting Help

- Read existing documentation
- Check examples in `examples/`
- Review existing agent code
- Create an issue for questions

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- CHANGELOG.md for specific contributions

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Spec-Kit AI!** 🎉

Your contributions help make automated testing more accessible and powerful for everyone.
