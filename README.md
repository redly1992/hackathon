# Multi-Agent Workflow Tool

A powerful multi-agent system that chains AI agents together using GitHub Copilot CLI. Each agent's output becomes the next agent's input, creating sophisticated AI workflows.

## 🌟 Features

- **Multi-Agent Chain**: Connect multiple AI agents in sequence
- **Markdown-Based Agents**: Define agents with simple markdown files
- **Flexible Workflow**: Choose which agents to run and in what order
- **Extensible**: Easily add more agents by creating new markdown files
- **Copilot-Powered**: Leverages GitHub Copilot CLI for AI processing

## 📁 Project Structure

```
hackathon/
├── agents/
│   ├── agent-a.md      # Data Analyzer agent
│   ├── agent-b.md      # Report Generator agent
│   ├── agent-c.md      # Action Planner agent
│   └── [your-agent].md # Add more agents here
├── index.js            # Main CLI tool
├── package.json
└── README.md
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Multi-Agent Workflow

**Basic usage (runs agent-a → agent-b):**
```bash
node index.js "Analyze sales data: Q1=100 units, Q2=150 units, Q3=200 units"
```

**Python version (alternative):**
```bash
python multi_agent.py "Analyze sales data: Q1=100 units, Q2=150 units"
```

**Custom agent sequence:**
```bash
node index.js "Your input here" agent-a agent-b
```

**Single agent:**
```bash
node index.js "Your question" agent-a
```

## 🤖 Built-in Agents

### Agent A - Data Analyzer
- **Role**: Analyzes data and extracts insights
- **Output**: Structured analysis with metrics, trends, and insights
- **Best for**: Data analysis, pattern recognition, metrics extraction

### Agent B - Report Generator
- **Role**: Transforms analysis into professional reports
- **Input**: Analysis results from Agent A
- **Output**: Polished report with executive summary and recommendations
- **Best for**: Documentation, presentations, business reports

### Agent C - Action Planner
- **Role**: Creates actionable plans from reports
- **Input**: Report from Agent B
- **Output**: Time-bound action plan with priorities and resources
- **Best for**: Project planning, task breakdown, implementation strategy

## 🔧 How It Works

1. **Agent Definition**: Each agent is defined in a markdown file in `agents/`
2. **CLI Execution**: Run the tool with your input text
3. **Sequential Processing**:
   - Agent A receives your input
   - Agent A processes via Copilot CLI with its context
   - Agent A's output → Agent B's input
   - Agent B processes and produces final output
4. **Result**: Final agent's output is displayed

## ➕ Adding New Agents

Create a new markdown file in the `agents/` folder:

```markdown
# Agent C - Your Agent Name

## Role
Describe the agent's role and purpose

## Instructions
1. Step-by-step instructions
2. What the agent should do
3. How to process input

## Output Format
Define the expected output format

## Example
Show an example transformation
```

Then use it:
```bash
node index.js "Your input" agent-a agent-c
```

## 💡 Use Cases

### Example 1: Data Analysis Pipeline
```bash
node index.js "Sales metrics: January $50k, February $65k, March $80k"
```
- Agent A analyzes growth patterns
- Agent B creates executive report

### Example 2: Custom Workflow
```bash
node index.js "Summarize customer feedback" agent-a agent-b
```

### Example 3: Research to Report
```bash
node index.js "What are AI trends in 2025?" agent-a agent-b
```

## 🎯 Command-Line Options

```
node index.js "<user-input>" [agent-names...]
```

**Parameters:**
- `user-input` (required): Your question or data to process
- `agent-names` (optional): Space-separated list of agents to run in order
  - Default: `agent-a agent-b`

**Examples:**
```bash
# Default workflow
node index.js "Analyze this data"

# Custom agents
node index.js "Your input" agent-a agent-c agent-b

# Single agent
node index.js "Quick analysis" agent-a

# Help
node index.js
```

## 📋 Requirements

- Node.js (v14 or higher)
- npm or yarn
- GitHub Copilot CLI access

## 🛠️ Development

### Project Dependencies

- `@githubnext/copilot-cli`: GitHub's Copilot CLI tool

### File Structure

- **index.js**: Main orchestrator that chains agents
- **agents/*.md**: Agent definitions (easily extensible)
- **package.json**: Project configuration

## 🔄 Workflow Diagram

```
User Input
    ↓
[Agent A: Analyzer]
    ↓ (output)
[Agent B: Report Generator]
    ↓ (output)
Final Result
```

## 🤝 Contributing

To add new agents:
1. Create `agents/agent-name.md`
2. Define role, instructions, and output format
3. Run with: `node index.js "input" agent-name`

## 📝 License

MIT

## 🎓 Learn More

- [GitHub Copilot CLI](https://githubnext.com/projects/copilot-cli)
- [Multi-Agent Systems](https://en.wikipedia.org/wiki/Multi-agent_system)

---

**Built with ❤️ using GitHub Copilot CLI**
