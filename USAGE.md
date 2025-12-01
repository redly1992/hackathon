# Multi-Agent Workflow Tool - Quick Start Guide

## 🎯 Overview

This tool orchestrates multiple AI agents using GitHub Copilot CLI. Each agent receives input, processes it with its specific role/instructions, and passes output to the next agent.

## 🏗️ Architecture

```
User Input
    ↓
┌─────────────────────┐
│   Agent A           │  ← Reads agent-a.md (Data Analyzer)
│   (Copilot CLI)     │
└─────────────────────┘
    ↓ (output becomes next input)
┌─────────────────────┐
│   Agent B           │  ← Reads agent-b.md (Report Generator)
│   (Copilot CLI)     │
└─────────────────────┘
    ↓
Final Result
```

## 📋 Available Agents

| Agent | Role | Purpose |
|-------|------|---------|
| `agent-a` | Data Analyzer | Analyzes data, extracts insights, calculates metrics |
| `agent-b` | Report Generator | Creates professional reports with recommendations |
| `agent-c` | Action Planner | Develops actionable plans with timelines |

## 🚀 Usage

### Basic Command Structure
```bash
node index.js "<your-input>" [agent-names...]
```

### Examples

#### 1. Default Workflow (A → B)
```bash
node index.js "Analyze sales: Q1=$100k, Q2=$150k, Q3=$200k"
```
- Agent A analyzes the data
- Agent B creates a professional report

#### 2. Custom Agent Sequence
```bash
node index.js "Customer satisfaction dropped from 4.5 to 3.2 stars" agent-a agent-b agent-c
```
- Agent A analyzes the problem
- Agent B creates a report
- Agent C develops an action plan

#### 3. Single Agent
```bash
node index.js "Quick analysis of traffic trends" agent-a
```
- Only Agent A processes the input

#### 4. Different Sequence
```bash
node index.js "Launch metrics: 500 signups, 120 conversions" agent-a agent-c
```
- Agent A analyzes
- Agent C creates action plan (skips B)

## 🔧 How It Works

1. **Load Agents**: Reads all `.md` files from `agents/` folder
2. **Parse Input**: Takes your input text and first agent name
3. **Execute Chain**:
   - Send input + agent description to Copilot CLI
   - Get response from Copilot
   - Use response as input for next agent
   - Repeat until all agents complete
4. **Display Results**: Shows each agent's output

## ➕ Adding New Agents

1. Create `agents/agent-name.md`:
```markdown
# Agent Name - Your Role

## Role
Describe what this agent does

## Instructions
1. Clear step-by-step instructions
2. What to do with input
3. How to format output

## Output Format
Define expected output structure
```

2. Use it:
```bash
node index.js "Your input" agent-name
```

## 💡 Best Practices

### For Input
- Be specific and clear
- Include relevant data/context
- Use structured format when possible

### For Agents
- Define clear roles and boundaries
- Specify output format
- Include examples in agent definitions
- Keep instructions focused

### For Workflows
- Start with 2-3 agents max
- Chain agents logically
- Test each agent individually first

## 🎓 Example Workflows

### Business Analysis Pipeline
```bash
node index.js "Monthly revenue: Jan $50k, Feb $65k, Mar $80k, Apr $95k" agent-a agent-b
```
**Result**: Analysis → Professional Report

### Full Strategy Development
```bash
node index.js "Market opportunity: 10k potential customers, $500 avg value" agent-a agent-b agent-c
```
**Result**: Analysis → Report → Action Plan

### Quick Insights
```bash
node index.js "Website: 5k visitors → 15k visitors in 3 months" agent-a
```
**Result**: Quick analysis only

## 🐛 Troubleshooting

### Common Issues

**Issue**: Agent not found
```
❌ Agent "agent-x" not found
```
**Solution**: Check agent filename in `agents/` folder (must be `agent-x.md`)

**Issue**: Copilot CLI error
```
❌ Copilot CLI failed
```
**Solution**: Ensure GitHub Copilot CLI is installed and authenticated

**Issue**: No output
```
No agents found
```
**Solution**: Ensure `.md` files exist in `agents/` folder

## 📊 Output Structure

Each agent execution shows:
```
📋 Executing Agent: AGENT-NAME
------------------------------------------------------------
Input: [preview of input text]

⏳ Processing...

✅ AGENT-NAME Output:
[Agent's response from Copilot CLI]

============================================================
```

## 🔍 Understanding the Flow

```
┌──────────────────────────────────────────────┐
│ 1. User runs: node index.js "data" agent-a  │
└──────────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────────┐
│ 2. Load agent-a.md description               │
└──────────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────────┐
│ 3. Call Copilot CLI with:                    │
│    - Agent description (context)             │
│    - User input                              │
└──────────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────────┐
│ 4. Copilot processes and returns output     │
└──────────────────────────────────────────────┘
                    ↓
┌──────────────────────────────────────────────┐
│ 5. Display result to user                   │
└──────────────────────────────────────────────┘
```

## 📝 Tips

1. **Start Simple**: Test with basic inputs first
2. **Iterate**: Refine agent descriptions based on results
3. **Chain Wisely**: Ensure each agent's output works as next agent's input
4. **Monitor**: Watch the console output to debug issues
5. **Extend**: Add more agents as needed for your workflows

## 🎯 Next Steps

1. Run the demo: `node index.js "Test data: 100, 200, 300"`
2. Read example outputs in console
3. Try custom agent sequences
4. Create your own agents!

---

**Happy Agent Orchestration! 🤖**
