# 📚 Documentation Index

Welcome to Spec-Kit AI documentation! Start here to find what you need.

---

## 🚀 Getting Started (Start Here!)

### First Time Users
1. **[VISUAL_SUMMARY.txt](VISUAL_SUMMARY.txt)** - Quick visual overview (1 min)
2. **[QUICKSTART.md](QUICKSTART.md)** - Get running in 5 minutes
3. **[README.md](README.md)** - Complete feature overview

### Setup
- **[setup.ps1](setup.ps1)** - Automated setup script
- **Quick command**: `.\setup.ps1` or `npm install && npm run build && npm start init`

---

## 📖 Core Documentation

### For Users
- **[README.md](README.md)** ⭐ START HERE
  - Features overview
  - Installation guide
  - Basic usage
  - Examples

- **[QUICKSTART.md](QUICKSTART.md)** 🚀 TUTORIAL
  - 5-minute setup guide
  - First test walkthrough
  - Common commands
  - Troubleshooting

- **[SPEC_TEMPLATE.md](SPEC_TEMPLATE.md)** 📝 REFERENCE
  - Markdown spec format
  - Supported actions
  - Examples
  - Best practices

### For Developers
- **[EXTENDING.md](EXTENDING.md)** 🔌 GUIDE
  - Creating custom agents
  - Adding new actions
  - Extending auto-fix
  - Code examples

- **[ARCHITECTURE.md](ARCHITECTURE.md)** 🏗️ DESIGN
  - System architecture
  - Data flow
  - Design principles
  - Technical details

- **[CONTRIBUTING.md](CONTRIBUTING.md)** 🤝 GUIDE
  - Development setup
  - Code style
  - Pull request process
  - Best practices

### For Project Management
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** 📊 OVERVIEW
  - Project components
  - Features list
  - Innovation points
  - Future roadmap

- **[CHANGELOG.md](CHANGELOG.md)** 📜 HISTORY
  - Version history
  - Feature additions
  - Bug fixes
  - Breaking changes

- **[HACKATHON_READY.md](HACKATHON_READY.md)** 🎉 STATUS
  - Completion checklist
  - Demo script
  - Presentation points
  - Quick reference

---

## 🎨 Examples & Templates

### Example Specifications
Located in `examples/` directory:

1. **[examples/login.md](examples/login.md)** - User authentication test
2. **[examples/search.md](examples/search.md)** - Search functionality test
3. **[examples/registration.md](examples/registration.md)** - User registration flow
4. **[examples/checkout.md](examples/checkout.md)** - E-commerce checkout

### Templates
- **[SPEC_TEMPLATE.md](SPEC_TEMPLATE.md)** - Blank template with all options

---

## 💻 Source Code

### Core Files
Located in `src/` directory:

- **[src/types.ts](src/types.ts)** - TypeScript type definitions
- **[src/agent.ts](src/agent.ts)** - Base Agent class & registry
- **[src/cli.ts](src/cli.ts)** - CLI implementation
- **[src/index.ts](src/index.ts)** - Public API exports

### Agents
Located in `src/agents/` directory:

1. **[src/agents/markdown-parser.agent.ts](src/agents/markdown-parser.agent.ts)**
   - Parses markdown specifications
   - Extracts test metadata
   - Structures test steps

2. **[src/agents/test-generator.agent.ts](src/agents/test-generator.agent.ts)**
   - Generates Playwright code
   - Creates .spec.ts files
   - Handles file writing

3. **[src/agents/test-executor.agent.ts](src/agents/test-executor.agent.ts)**
   - Executes Playwright tests
   - Collects test results
   - MCP integration point

4. **[src/agents/test-validator.agent.ts](src/agents/test-validator.agent.ts)**
   - Validates test results
   - Auto-fixes common errors
   - Rewrites test files

5. **[src/agents/orchestrator.agent.ts](src/agents/orchestrator.agent.ts)**
   - Coordinates workflow
   - Tracks tasks
   - Manages retries

---

## ⚙️ Configuration

- **[package.json](package.json)** - Dependencies & scripts
- **[tsconfig.json](tsconfig.json)** - TypeScript configuration
- **[playwright.config.ts](playwright.config.ts)** - Playwright settings
- **[.gitignore](.gitignore)** - Git exclusions
- **[.vscode/settings.json](.vscode/settings.json)** - VS Code settings

---

## 📋 Quick Reference by Task

### I want to...

#### ...understand the project
→ Read [README.md](README.md) then [ARCHITECTURE.md](ARCHITECTURE.md)

#### ...get started quickly
→ Run `.\setup.ps1` then read [QUICKSTART.md](QUICKSTART.md)

#### ...create my first test
→ Follow [QUICKSTART.md](QUICKSTART.md) and use [SPEC_TEMPLATE.md](SPEC_TEMPLATE.md)

#### ...add a custom agent
→ Read [EXTENDING.md](EXTENDING.md) section "Adding a New Agent"

#### ...add a new test action
→ Read [EXTENDING.md](EXTENDING.md) section "Adding New Test Actions"

#### ...understand the architecture
→ Read [ARCHITECTURE.md](ARCHITECTURE.md)

#### ...contribute to the project
→ Read [CONTRIBUTING.md](CONTRIBUTING.md)

#### ...demo the project
→ Read [HACKATHON_READY.md](HACKATHON_READY.md) section "Demo Flow"

#### ...see examples
→ Check `examples/` directory

#### ...troubleshoot issues
→ Read [QUICKSTART.md](QUICKSTART.md) section "Troubleshooting"

---

## 🎯 Documentation by Role

### As a Tester
1. [QUICKSTART.md](QUICKSTART.md) - Setup
2. [SPEC_TEMPLATE.md](SPEC_TEMPLATE.md) - Write specs
3. [examples/](examples/) - Reference examples

### As a Developer
1. [README.md](README.md) - Overview
2. [ARCHITECTURE.md](ARCHITECTURE.md) - Design
3. [EXTENDING.md](EXTENDING.md) - Extend functionality
4. [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guide

### As a Project Manager
1. [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Project overview
2. [HACKATHON_READY.md](HACKATHON_READY.md) - Status & demo
3. [CHANGELOG.md](CHANGELOG.md) - Version history

### As a Hackathon Judge
1. [HACKATHON_READY.md](HACKATHON_READY.md) - Presentation points
2. [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Innovation highlights
3. [ARCHITECTURE.md](ARCHITECTURE.md) - Technical depth
4. Live demo: `.\setup.ps1` then `npm start run -v`

---

## 📊 Documentation Statistics

- **Total Documentation Files**: 10
- **Total Pages**: ~100+ pages
- **Code Comments**: Extensive JSDoc
- **Examples**: 4 complete specs
- **Guides**: 8 comprehensive guides

---

## 🔗 Quick Links

### Essential Reading (Priority Order)
1. [VISUAL_SUMMARY.txt](VISUAL_SUMMARY.txt) - 1 min overview
2. [QUICKSTART.md](QUICKSTART.md) - 5 min tutorial
3. [README.md](README.md) - 10 min overview
4. [EXTENDING.md](EXTENDING.md) - When extending

### Reference Materials
- [SPEC_TEMPLATE.md](SPEC_TEMPLATE.md) - Spec format
- [ARCHITECTURE.md](ARCHITECTURE.md) - Deep dive
- [CONTRIBUTING.md](CONTRIBUTING.md) - Development

### Project Info
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Summary
- [HACKATHON_READY.md](HACKATHON_READY.md) - Demo guide
- [CHANGELOG.md](CHANGELOG.md) - History

---

## 🎓 Learning Path

### Beginner Path (1 hour)
1. Read [VISUAL_SUMMARY.txt](VISUAL_SUMMARY.txt) (1 min)
2. Run `.\setup.ps1` (5 min)
3. Follow [QUICKSTART.md](QUICKSTART.md) (15 min)
4. Explore `examples/` (10 min)
5. Create first test using [SPEC_TEMPLATE.md](SPEC_TEMPLATE.md) (20 min)
6. Run your test (5 min)

### Intermediate Path (3 hours)
1. Complete Beginner Path
2. Read [README.md](README.md) thoroughly (20 min)
3. Read [ARCHITECTURE.md](ARCHITECTURE.md) (30 min)
4. Study source code in `src/` (60 min)
5. Create custom test suite (40 min)

### Advanced Path (1 day)
1. Complete Intermediate Path
2. Read [EXTENDING.md](EXTENDING.md) (30 min)
3. Read [CONTRIBUTING.md](CONTRIBUTING.md) (20 min)
4. Create custom agent (2 hours)
5. Add custom test actions (1 hour)
6. Improve auto-fix patterns (1 hour)
7. Document your work (30 min)

---

## 📞 Support

### Need Help?
1. Check [QUICKSTART.md](QUICKSTART.md) Troubleshooting section
2. Review examples in `examples/`
3. Read relevant documentation above
4. Check source code comments

### Found a Bug?
See [CONTRIBUTING.md](CONTRIBUTING.md) - Reporting Bugs section

### Want to Contribute?
See [CONTRIBUTING.md](CONTRIBUTING.md) for complete guide

---

## 🎉 Ready to Start?

```powershell
# Quick start command
.\setup.ps1

# Or step by step
npm install
npm run build
npm start init
npm start run -v
```

Then read [QUICKSTART.md](QUICKSTART.md) for your first test!

---

**Welcome to Spec-Kit AI!** 🚀

*Making automated testing simple, intelligent, and extensible.*

---

Last Updated: December 1, 2024
Documentation Version: 1.0.0
