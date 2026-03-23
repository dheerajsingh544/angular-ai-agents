<div align="center">
  <img src="../Angular_Ninja.png" alt="Angular Ninja Logo" width="200"/>
  
  # Angular Ninja - Agent Documentation 🥷
  
  ### Specialized AI Agents for Angular Development
  
</div>

---

This directory contains detailed documentation for each AI agent in the Angular Ninja system. These agents can be triggered by AI assistants like GitHub Copilot, Claude, or other MCP-compatible tools.

## 📋 Available Agents

| Agent | Trigger | Purpose |
|-------|---------|---------|
| [Orchestrator](./orchestrator-agent.md) | `@orchestrator` | Coordinates multiple agents and manages workflows |
| [Frontend Developer](./frontend-agent.md) | `@frontend` | Generates Angular components from requirements or Figma |
| [Code Review](./code-review-agent.md) | `@code-review` | Reviews code for best practices and quality |
| [Unit Test Writer](./unit-test-agent.md) | `@unit-test` | Generates comprehensive unit tests |

## 🚀 Quick Start

### Using with GitHub Copilot Chat

```
You: @orchestrator Build a login page with email and password
```

```
You: @frontend Generate a card component from this Figma design
```

```
You: @code-review Check this component for issues
```

```
You: @unit-test Generate tests for this service
```

### Using with Claude or MCP

Include the agent markdown files in your context:

```
# In your Claude prompt:
I'm working on an Angular project. Please act as the @frontend agent 
(see frontend-agent.md) and generate a login component.
```

## 🧠 How Agents Work

### 1. Agent Triggers
Each agent can be triggered by:
- **Explicit mentions**: `@code-review`, `@frontend`, etc.
- **Natural language**: "review this code", "generate a component"
- **Context-based**: AI assistant infers from your request

### 2. Agent Collaboration
Agents work together through the Orchestrator:

```
User Request → Orchestrator → Frontend Agent → Code Review Agent → Unit Test Agent → Final Output
```

### 3. Context Awareness
All agents are aware of:
- ✅ Existing project structure
- ✅ Shared components and utilities
- ✅ Global styles and variables
- ✅ Angular best practices
- ✅ Your coding conventions

## 📖 Agent Details

### Orchestrator Agent
**Central coordinator** that manages complex workflows.

**Use when:**
- You have a high-level task
- Multiple agents needed
- Complex dependencies
- Need retry/validation

**Example:**
```
@orchestrator Create a complete login system with:
- Login component
- Auth service
- Route guards
- Unit tests
```

[Read full documentation →](./orchestrator-agent.md)

---

### Frontend Developer Agent
**UI component generator** from requirements or Figma designs.

**Use when:**
- Creating new components
- Converting Figma to Angular
- Building responsive UIs
- Need reusable components

**Example:**
```
@frontend Generate a product card component with:
- Product image
- Title and description
- Price display
- Add to cart button
```

[Read full documentation →](./frontend-agent.md)

---

### Code Review Agent
**Quality assurance** for Angular code.

**Use when:**
- Reviewing new code
- Checking conventions
- Finding duplication
- Ensuring best practices

**Example:**
```
@code-review Check this component for:
- Naming conventions
- Best practices
- Reusability
- Accessibility
```

[Read full documentation →](./code-review-agent.md)

---

### Unit Test Writer Agent
**Test generator** for comprehensive coverage.

**Use when:**
- Need tests for components
- Testing services
- Testing pipes
- Want high coverage

**Example:**
```
@unit-test Generate tests for this service with:
- HTTP request mocking
- Error handling
- Edge cases
- 85% coverage target
```

[Read full documentation →](./unit-test-agent.md)

---

## 🔄 Typical Workflows

### Workflow 1: Build New Feature
```
1. @orchestrator Create a user profile page
   ├─ Analyzes existing project
   ├─ @frontend Generates ProfileComponent
   ├─ @code-review Validates code
   ├─ @frontend Fixes any issues
   ├─ @unit-test Generates tests
   └─ @code-review Final validation
```

### Workflow 2: Figma to Angular
```
1. @frontend Convert Figma design to component
   ├─ Parses Figma MCP data
   ├─ Identifies reusable components
   ├─ Generates Angular code
   └─ Creates responsive styles

2. @code-review Validate output
   ├─ Checks naming conventions
   ├─ Verifies reusability
   └─ Suggests improvements

3. @unit-test Generate tests
   └─ Creates comprehensive test suite
```

### Workflow 3: Code Quality Check
```
1. @code-review Review entire feature
   ├─ Scans all files
   ├─ Identifies issues
   └─ Generates report

2. Developer fixes issues

3. @code-review Re-validate
   └─ Confirms fixes
```

## 🎯 Best Practices

### When to Use Each Agent

| Scenario | Agent(s) to Use |
|----------|----------------|
| "I need a login page" | `@orchestrator` (coordinates all) |
| "Generate this specific component" | `@frontend` |
| "Is this code following best practices?" | `@code-review` |
| "I need tests for this" | `@unit-test` |
| "Build everything from Figma" | `@orchestrator` + `@frontend` |
| "Review my PR before submitting" | `@code-review` |

### Effective Prompting

#### ✅ Good Prompts
```
@frontend Create a reusable button component with:
- Primary, secondary, and tertiary variants
- Loading state
- Disabled state
- Icon support
```

```
@code-review Check this component for:
- Angular best practices
- Reusability opportunities
- Accessibility issues
```

#### ❌ Vague Prompts
```
@frontend Make a button
```

```
@code-review Review this
```

### Agent Chaining

Instead of:
```
1. @frontend Generate component
2. Manually review
3. @unit-test Generate tests
4. Manually review
```

Use:
```
@orchestrator Generate component with tests and review
```

## 🔧 Configuration

### Global Configuration
Create `.angular-ai-agents.config.json` in your project root:

```json
{
  "agents": {
    "orchestrator": {
      "enabled": true,
      "maxConcurrentTasks": 3,
      "retryStrategy": {
        "maxRetries": 3,
        "backoffMs": 1000
      }
    },
    "frontend": {
      "enabled": true,
      "defaultChangeDetection": "OnPush",
      "createStandalone": true,
      "useExistingComponents": true
    },
    "codeReview": {
      "enabled": true,
      "strict": false,
      "checkAccessibility": true
    },
    "unitTest": {
      "enabled": true,
      "framework": "jasmine",
      "coverageTarget": 80
    }
  },
  "project": {
    "prefix": "app",
    "styleFormat": "scss"
  }
}
```

### Agent-Specific Configuration

See individual agent documentation for detailed configuration options.

## 🤖 MCP Integration

### Model Context Protocol Support

These agent definitions are designed to work with MCP (Model Context Protocol). AI assistants can read these markdown files to understand agent capabilities.

### Integration Steps

1. **Add agents to your MCP context:**
   ```json
   {
     "mcpServers": {
       "angular-ai-agents": {
         "command": "npx",
         "args": ["angular-ai-agents"],
         "agentDocs": "./agents/*.md"
       }
     }
   }
   ```

2. **Reference agents in prompts:**
   ```
   Please act as the @frontend agent defined in frontend-agent.md
   and generate a login component.
   ```

3. **Use with Figma MCP:**
   ```
   @frontend Convert this Figma design (from Figma MCP) to Angular component
   ```

## 📊 Agent Capabilities Matrix

| Capability | Orchestrator | Frontend | Code Review | Unit Test |
|------------|:------------:|:--------:|:-----------:|:---------:|
| Task Coordination | ✅ | ❌ | ❌ | ❌ |
| Component Generation | ❌ | ✅ | ❌ | ❌ |
| Figma Integration | ✅ | ✅ | ❌ | ❌ |
| Code Validation | ✅ | ❌ | ✅ | ❌ |
| Test Generation | ❌ | ❌ | ❌ | ✅ |
| Reusability Check | ❌ | ✅ | ✅ | ❌ |
| Best Practices | ✅ | ✅ | ✅ | ✅ |
| Accessibility | ❌ | ✅ | ✅ | ❌ |
| Retry Mechanism | ✅ | ❌ | ❌ | ❌ |

## 🛠️ Extending Agents

### Create Custom Agent

1. Create agent definition: `custom-agent.md`
2. Implement agent class extending `BaseAgent`
3. Register with orchestrator
4. Document capabilities and usage

```typescript
// custom-agent.ts
import { BaseAgent } from 'angular-ai-agents';

export class CustomAgent extends BaseAgent {
  type = AgentType.CUSTOM;
  name = 'My Custom Agent';
  // ... implementation
}

// Register
orchestrator.registerAgent(new CustomAgent());
```

## 📚 Additional Resources

- [Main README](../README.md) - Package overview
- [API Documentation](../docs/API.md) - TypeScript API reference
- [Examples](../examples/) - Usage examples
- [Configuration Guide](../CONFIG.md) - Detailed configuration

## 🤝 Contributing

Want to improve agent capabilities? See [CONTRIBUTING.md](../CONTRIBUTING.md)

## 📄 License

MIT License - see [LICENSE](../LICENSE)

---

**Need Help?**
- 📖 Read agent-specific documentation above
- 💬 Ask in discussions
- 🐛 Report issues on GitHub
- 📧 Contact maintainers
