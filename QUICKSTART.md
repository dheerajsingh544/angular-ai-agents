<div align="center">
  <img src="./Angular_Ninja.png" alt="Angular Ninja Logo" width="250"/>
  
  # Angular Ninja - Quick Start Guide 🥷
  
  ### Get up and running in 5 minutes
  
</div>

---

## 📦 Installation

```bash
npm install angular-ai-agents
```

During installation, you'll be prompted with an interactive setup wizard.

## 🎯 Setup Options

### Option 1: Full Setup with Figma MCP (Recommended for UI Generation)

When prompted during installation:

```
Would you like to configure Figma MCP integration? (y/n) [n]: y

🔑 Figma API Token
   Get your token from: https://www.figma.com/developers/api#access-tokens
Enter your Figma API token: figd_xxxxxxxxxxxxxxxxxxxxx

📁 Default Figma File Key (Optional)
Enter default Figma file key (or press Enter to skip): [optional]

⚙️ Angular Component Preferences
Component selector prefix [app]: app
Style format (scss/css/sass) [scss]: scss
Use standalone components? (y/n) [y]: y
```

### Option 2: Skip Figma Setup (Code Review & Testing Only)

```
Would you like to configure Figma MCP integration? (y/n) [n]: n
```

You can still use:
- ✅ Code Review Agent
- ✅ Unit Test Writer Agent
- ✅ Orchestrator Agent
- ✅ Frontend Agent (without Figma, using requirements only)

---

## 🚀 Usage After Installation

### Configuration Files Created

After setup, you'll find:

```
your-project/
└── .angular-ai-agents/
    ├── config.json          # Main configuration
    ├── .env                 # Environment variables (if Figma enabled)
    └── agents/              # Agent definition files
        ├── orchestrator-agent.md
        ├── frontend-agent.md
        ├── code-review-agent.md
        └── unit-test-agent.md
```

### Using Agents with AI Assistants

#### 1️⃣ With GitHub Copilot Chat

```
@orchestrator build a login page with email and password
```

```
@frontend create a reusable button component
```

```
@code-review check this component for best practices
```

```
@unit-test generate tests for LoginComponent
```

#### 2️⃣ With Claude Desktop (MCP)

Make sure `mcp-config.json` is in your Claude config:

```
Convert this Figma design to an Angular component
[Attach Figma URL or JSON]
```

#### 3️⃣ With Cursor or Other AI Assistants

Reference the agent markdown files:

```
Using @orchestrator-agent, build a dashboard page
```

---

## 🎨 Using with Figma (If Configured)

### Method 1: Figma URL

```
@frontend convert this Figma design to Angular component
https://www.figma.com/file/YOUR_FILE_KEY/...
```

### Method 2: Figma MCP JSON

```json
{
  "figmaFileKey": "YOUR_FILE_KEY",
  "nodeId": "123:456",
  "componentName": "LoginPage"
}
```

The agent will:
1. Fetch the Figma design
2. Parse layout, colors, typography
3. Generate Angular component + HTML + SCSS
4. Reuse existing components when possible

---

## 🔄 Reconfigure Anytime

```bash
npm run setup
```

This will:
- Update Figma credentials
- Change Angular preferences
- Modify agent behavior

---

## 📚 Documentation

- **Agent Definitions**: `.angular-ai-agents/agents/`
- **Figma Setup Guide**: `node_modules/angular-ai-agents/docs/FIGMA_SETUP.md`
- **Examples**: `node_modules/angular-ai-agents/docs/EXAMPLES.md`

---

## 🔑 Getting Figma API Token (If Needed Later)

1. Go to [Figma Settings](https://www.figma.com/settings)
2. Scroll to **Personal Access Tokens**
3. Click **Generate new token**
4. Copy the token
5. Run `npm run setup` to configure

---

## 🛠️ Troubleshooting

### Figma API Not Working

```bash
# Check your configuration
cat .angular-ai-agents/config.json

# Verify API token
cat .angular-ai-agents/.env
```

### Agent Not Responding

Make sure:
- Agent markdown files are in `.angular-ai-agents/agents/`
- You're using the correct trigger: `@orchestrator`, `@frontend`, etc.
- Your AI assistant supports custom instructions/context

### Re-run Setup

```bash
cd your-project
npm run setup
```

---

## 💡 Tips

1. **Start Simple**: Skip Figma initially, use text requirements
2. **Code Review First**: Always review generated code with `@code-review`
3. **Reuse Components**: Agents automatically detect and reuse existing code
4. **Iterate**: Use `@orchestrator` for complex workflows that chain agents

---

## 🎯 Example Workflow

```
Step 1: Generate Component
@frontend create a login component with email/password fields

Step 2: Review Code
@code-review check the generated login component

Step 3: Generate Tests
@unit-test create tests for LoginComponent

Step 4: Orchestrate Full Flow (Alternative)
@orchestrator build and test a complete login page
```

---

## 📞 Need Help?

- Check agent definitions: `.angular-ai-agents/agents/*.md`
- Read documentation: `node_modules/angular-ai-agents/docs/`
- Re-run setup: `npm run setup`

---

<div align="center">
  <img src="./Angular_Ninja.png" alt="Angular Ninja" width="120"/>
  
  ### 🥷 Code smarter with Angular Ninja! 🚀
  
  [Full Documentation](./README.md) • [Agent Docs](./agents/README.md) • [Figma Setup](./docs/FIGMA_SETUP.md)
  
</div>
