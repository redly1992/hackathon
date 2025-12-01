# Demo Examples for Multi-Agent Workflow

## Example 1: Sales Data Analysis
```bash
node index.js "Analyze sales performance: Q1 revenue $120k with 450 customers, Q2 revenue $185k with 620 customers, Q3 revenue $210k with 750 customers"
```

**Flow:** 
- Agent A analyzes the sales data
- Agent B generates a professional report

---

## Example 2: Full Pipeline with Action Plan
```bash
node index.js "Our customer satisfaction dropped from 4.5 to 3.8 stars. Main complaints: slow response time, unclear documentation, limited features" agent-a agent-b agent-c
```

**Flow:**
- Agent A analyzes the satisfaction data
- Agent B creates a detailed report
- Agent C develops an action plan

---

## Example 3: Quick Analysis Only
```bash
node index.js "Website traffic: January 10k visitors, February 15k visitors, March 25k visitors" agent-a
```

**Flow:**
- Agent A provides quick analysis only

---

## Example 4: Custom Agent Sequence
```bash
node index.js "Product launch results: 500 signups, 120 conversions, $15k revenue" agent-a agent-c
```

**Flow:**
- Agent A analyzes the launch data
- Agent C creates action plan (skips report generation)

---

## How to Run

1. Open terminal in the project directory
2. Copy any example command above
3. Run it and observe the multi-agent workflow in action

## Expected Output Structure

Each agent will display:
- 📋 Agent name and role
- Input it received
- ⏳ Processing indicator
- ✅ Generated output
- Passes output to next agent

Final result shows complete workflow outcome!
