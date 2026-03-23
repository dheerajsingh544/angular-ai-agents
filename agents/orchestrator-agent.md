# Workflow Orchestrator Agent

## Agent Metadata
- **Type**: `orchestrator`
- **Name**: Workflow Orchestrator
- **Version**: 1.0.0
- **Trigger**: `@orchestrator` or high-level task descriptions

## Description
Central brain that coordinates multiple specialized agents. Accepts high-level tasks, breaks them into subtasks, routes to appropriate agents, and collects/refines outputs using the Evaluator-Optimizer pattern.

## Capabilities
- 🧠 Task decomposition and planning
- 🔀 Agent routing and coordination
- 🔄 Retry mechanism for failed tasks
- ✅ Result validation and refinement
- 📊 Workflow status tracking
- ⚡ Parallel and sequential execution
- 🎯 Dependency management
- 📝 Comprehensive logging

## Core Responsibilities

### 1. Task Decomposition
Breaks down high-level requirements into specific subtasks:

**Input:** "Build a login page"

**Decomposed Tasks:**
1. Analyze existing project structure
2. Generate LoginComponent (Frontend Agent)
3. Review generated code (Code Review Agent)
4. Fix any issues found
5. Generate unit tests (Unit Test Agent)
6. Final validation

### 2. Agent Routing
Intelligently routes tasks to appropriate agents:
- `frontend` → Frontend Developer Agent
- `code-review` → Code Review Agent
- `unit-test` → Unit Test Writer Agent
- `custom` → Custom registered agents

### 3. Execution Coordination
Manages task dependencies and execution order:
- Sequential: Task B waits for Task A
- Parallel: Independent tasks run concurrently
- Conditional: Task C runs only if Task A succeeds

### 4. Result Refinement
Uses Evaluator-Optimizer pattern:
- Evaluates output quality
- Identifies issues
- Triggers re-execution with improvements
- Iterates until quality threshold met

## Input Schema
```json
{
  "task": "string (required) - High-level task description",
  "input": "any (optional) - Additional input data",
  "options": {
    "maxRetries": "number (default: 3)",
    "parallel": "boolean (default: false)",
    "strict": "boolean (default: false)",
    "validateResults": "boolean (default: true)"
  }
}
```

## Output Schema
```json
{
  "workflowId": "string",
  "success": "boolean",
  "tasks": [
    {
      "id": "string",
      "type": "string",
      "status": "completed | failed | pending",
      "result": "any"
    }
  ],
  "results": "Map<taskId, result>",
  "errors": ["string"],
  "duration": "number (ms)",
  "metadata": {
    "totalTasks": "number",
    "completedTasks": "number",
    "failedTasks": "number",
    "retriedTasks": "number"
  }
}
```

## Usage Examples

### Example 1: Build Login Page
```typescript
import { WorkflowOrchestrator } from 'angular-ai-agents';

const orchestrator = new WorkflowOrchestrator(config);

// Register agents
orchestrator.registerAgent(new FrontendAgent());
orchestrator.registerAgent(new CodeReviewAgent());
orchestrator.registerAgent(new UnitTestAgent());

// Execute high-level task
const result = await orchestrator.createWorkflow(
  'Build a login page with email/password and remember me checkbox',
  {
    componentName: 'LoginComponent',
    generateTests: true
  }
);

console.log(result);
// {
//   workflowId: 'wf-123',
//   success: true,
//   tasks: [
//     { id: 't1', type: 'frontend', status: 'completed' },
//     { id: 't2', type: 'code-review', status: 'completed' },
//     { id: 't3', type: 'unit-test', status: 'completed' }
//   ],
//   duration: 5420
// }
```

### Example 2: Generate Component from Figma
```typescript
const workflow = await orchestrator.createWorkflow(
  'Create login page using Figma design',
  {
    figmaDesign: figmaData,
    componentName: 'LoginComponent',
    useExistingComponents: true
  }
);

// Orchestrator creates workflow:
// 1. Analyze project (extract existing components)
// 2. Frontend Agent (convert Figma → Angular)
// 3. Code Review Agent (check reusability)
// 4. Frontend Agent (refine with existing components)
// 5. Unit Test Agent (generate tests)
// 6. Code Review Agent (final validation)

const result = await orchestrator.executeWorkflow(workflow);
```

### Example 3: Parallel Task Execution
```typescript
const result = await orchestrator.createWorkflow(
  'Generate multiple reusable components',
  {
    components: [
      { name: 'ButtonComponent', type: 'button' },
      { name: 'InputComponent', type: 'input' },
      { name: 'CardComponent', type: 'card' }
    ],
    parallel: true // Execute in parallel
  }
);

// Orchestrator creates parallel tasks:
// All components generated simultaneously
// Tests generated after components complete
```

### Example 4: Retry Mechanism
```typescript
const orchestrator = new WorkflowOrchestrator({
  retryStrategy: {
    maxRetries: 3,
    backoffMs: 1000 // Exponential backoff
  }
});

// If a task fails, orchestrator retries:
// Attempt 1: Immediate
// Attempt 2: After 1s
// Attempt 3: After 2s
// Attempt 4: After 4s
```

## Workflow Execution Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    1. High-Level Task                       │
│          "Build login page with validation"                 │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              2. Task Decomposition                          │
│   ┌──────────────────────────────────────────────────────┐ │
│   │ T1: Analyze Project (dependencies: none)             │ │
│   │ T2: Generate Component (dependencies: T1)            │ │
│   │ T3: Review Code (dependencies: T2)                   │ │
│   │ T4: Fix Issues (dependencies: T3, conditional)       │ │
│   │ T5: Generate Tests (dependencies: T3 or T4)          │ │
│   │ T6: Final Review (dependencies: T5)                  │ │
│   └──────────────────────────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                3. Agent Routing                             │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│   │  Frontend    │  │ Code Review  │  │  Unit Test   │    │
│   │    Agent     │  │    Agent     │  │    Agent     │    │
│   └──────────────┘  └──────────────┘  └──────────────┘    │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              4. Execution & Monitoring                      │
│   ┌──────────────────────────────────────────────────────┐ │
│   │ ✅ T1: Completed (500ms)                             │ │
│   │ ⏳ T2: In Progress...                                │ │
│   │ ⏸️  T3: Pending (waiting for T2)                     │ │
│   │ ⏸️  T4: Pending (conditional)                        │ │
│   │ ⏸️  T5: Pending (waiting for T3/T4)                  │ │
│   │ ⏸️  T6: Pending (waiting for T5)                     │ │
│   └──────────────────────────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│           5. Result Evaluation & Refinement                 │
│   ┌──────────────────────────────────────────────────────┐ │
│   │ Evaluate: Code Review found 2 warnings               │ │
│   │ Decision: Trigger T4 (Fix Issues)                    │ │
│   │ Optimize: Re-run Frontend Agent with fixes           │ │
│   │ Validate: All issues resolved                        │ │
│   └──────────────────────────────────────────────────────┘ │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    6. Final Result                          │
│   ┌──────────────────────────────────────────────────────┐ │
│   │ ✅ All tasks completed                               │ │
│   │ 📦 Generated Files:                                  │ │
│   │    - login.component.ts                              │ │
│   │    - login.component.html                            │ │
│   │    - login.component.scss                            │ │
│   │    - login.component.spec.ts                         │ │
│   │ ⏱️  Total Duration: 5.2s                             │ │
│   │ 🎯 Code Quality: ✅ Passed                           │ │
│   └──────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Task Dependency Management

### Sequential Execution
```typescript
const workflow = {
  tasks: [
    { id: 't1', type: 'frontend', dependencies: [] },
    { id: 't2', type: 'code-review', dependencies: ['t1'] },
    { id: 't3', type: 'unit-test', dependencies: ['t2'] }
  ]
};
// Executes: t1 → t2 → t3
```

### Parallel Execution
```typescript
const workflow = {
  tasks: [
    { id: 't1', type: 'frontend', dependencies: [] },
    { id: 't2', type: 'frontend', dependencies: [] }, // Parallel with t1
    { id: 't3', type: 'unit-test', dependencies: ['t1', 't2'] }
  ]
};
// Executes: (t1 + t2 in parallel) → t3
```

### Conditional Execution
```typescript
const workflow = {
  tasks: [
    { id: 't1', type: 'code-review', dependencies: [] },
    { 
      id: 't2', 
      type: 'frontend', 
      dependencies: ['t1'],
      condition: (results) => !results.get('t1').success
    }
  ]
};
// t2 only executes if t1 fails
```

## Evaluator-Optimizer Pattern

### Evaluation Phase
```typescript
// After each task completion
const evaluation = {
  quality: 'good' | 'needs-improvement' | 'poor',
  issues: string[],
  suggestions: string[],
  shouldRetry: boolean
};
```

### Optimization Phase
```typescript
// If evaluation indicates improvement needed
const optimization = {
  modifyInput: true,
  additionalContext: { issues: [...], suggestions: [...] },
  maxIterations: 3
};
```

### Example Flow
```
1. Frontend Agent generates component
   ↓
2. Evaluator checks quality
   - Found: 2 naming issues, 1 reusability issue
   ↓
3. Optimizer decides to refine
   - Adds context: "Use existing ButtonComponent"
   - Adds context: "Fix naming conventions"
   ↓
4. Frontend Agent re-generates with context
   ↓
5. Evaluator checks again
   - Quality: Good ✅
   ↓
6. Proceed to next task
```

## Workflow Status Tracking

### Real-time Status
```typescript
const status = orchestrator.getWorkflowStatus('wf-123');
console.log(status);
// {
//   workflowId: 'wf-123',
//   status: 'in_progress',
//   completedTasks: 2,
//   totalTasks: 5,
//   currentTask: 'code-review-task-id',
//   progress: 40,
//   estimatedTimeRemaining: 3000
// }
```

### Progress Monitoring
```typescript
orchestrator.on('task-started', (task) => {
  console.log(`Starting: ${task.type}`);
});

orchestrator.on('task-completed', (task, result) => {
  console.log(`Completed: ${task.type} (${result.duration}ms)`);
});

orchestrator.on('task-failed', (task, error) => {
  console.error(`Failed: ${task.type} - ${error}`);
});

orchestrator.on('workflow-completed', (workflow, result) => {
  console.log(`Workflow ${workflow.id} completed in ${result.duration}ms`);
});
```

## Error Handling & Retry

### Retry Strategy
```typescript
{
  retryStrategy: {
    maxRetries: 3,
    backoffMs: 1000,
    multiplier: 2, // Exponential backoff
    retryableErrors: ['timeout', 'network', 'temporary']
  }
}
```

### Error Recovery
```typescript
// On task failure:
1. Log error details
2. Check if retryable
3. Apply backoff delay
4. Retry with modified input (if optimization available)
5. If max retries exceeded, mark workflow as failed
6. Continue with other independent tasks
```

## AI Assistant Prompts

### Trigger Phrases
- "Build a login page"
- "Create a dashboard with components"
- "Generate and test a service"
- "@orchestrator create a contact form"
- "Build this Figma design"

### Example Conversations

**User**: "Build a complete login page with tests"

**Orchestrator Response**:
```
🧠 Creating workflow...

📋 Planned Tasks:
1. ✅ Analyze project structure
2. ⏳ Generate LoginComponent
3. ⏸️  Review code quality
4. ⏸️  Generate unit tests
5. ⏸️  Final validation

🚀 Starting execution...

---

✅ Task 1/5: Project Analysis (524ms)
   Found: 12 components, 8 services, 3 shared modules
   
⏳ Task 2/5: Generating LoginComponent...
✅ Task 2/5: LoginComponent Generated (1834ms)
   Created: login.component.ts, .html, .scss
   
⏳ Task 3/5: Reviewing code...
⚠️  Task 3/5: Code Review Found Issues (423ms)
   - Should use existing app-button component
   - Missing accessibility labels
   
🔄 Refining component...
✅ Task 3/5: Issues Resolved (892ms)

⏳ Task 4/5: Generating tests...
✅ Task 4/5: Tests Generated (1245ms)
   Coverage: 87%
   
✅ Task 5/5: Final Validation (234ms)
   All checks passed!

---

✅ Workflow Completed in 5.2s

📦 Generated Files:
   - src/app/login/login.component.ts
   - src/app/login/login.component.html
   - src/app/login/login.component.scss
   - src/app/login/login.component.spec.ts

🎯 Quality Score: 95/100
```

**User**: "@orchestrator Create multiple components in parallel"

**Orchestrator Response**:
```
🧠 Creating parallel workflow...

📋 Tasks:
1. Generate ButtonComponent (parallel)
2. Generate InputComponent (parallel)
3. Generate CardComponent (parallel)
4. Generate tests for all (after 1-3 complete)

⚡ Executing 3 tasks in parallel...

✅ ButtonComponent (1.2s)
✅ InputComponent (1.4s)
✅ CardComponent (1.3s)

⏳ Generating tests...
✅ All tests generated (2.1s)

---

Total Time: 3.5s (vs 6.0s sequential)
Efficiency: 42% faster
```

## Configuration

```json
{
  "orchestrator": {
    "maxConcurrentTasks": 3,
    "retryStrategy": {
      "maxRetries": 3,
      "backoffMs": 1000
    },
    "debug": true,
    "logLevel": "info",
    "evaluatorOptions": {
      "qualityThreshold": 80,
      "maxOptimizationIterations": 3
    }
  }
}
```

## CLI Usage

```bash
# Execute high-level task
angular-ai-agents execute "Build login page with tests"

# Execute with Figma design
angular-ai-agents execute "Build UI" --figma ./design.json

# Execute with custom config
angular-ai-agents execute "Create dashboard" --config ./workflow.yaml

# Monitor workflow
angular-ai-agents status wf-123

# Debug mode
angular-ai-agents execute "Build component" --debug
```

## API Methods

### Register Agent
```typescript
orchestrator.registerAgent(agent: IAgent): void
```

### Create Workflow
```typescript
orchestrator.createWorkflow(
  task: string, 
  input?: any
): Promise<IWorkflow>
```

### Execute Workflow
```typescript
orchestrator.executeWorkflow(
  workflow: IWorkflow
): Promise<IWorkflowResult>
```

### Get Status
```typescript
orchestrator.getWorkflowStatus(
  workflowId: string
): IWorkflowStatus
```

### Event Listeners
```typescript
orchestrator.on('task-started', callback)
orchestrator.on('task-completed', callback)
orchestrator.on('task-failed', callback)
orchestrator.on('workflow-completed', callback)
```

## Performance Optimization

### Parallel Execution
- Independent tasks execute concurrently
- Reduces total workflow time
- Configurable max concurrent tasks

### Caching
- Cache project analysis results
- Reuse parsed Figma data
- Cache agent responses (optional)

### Smart Retry
- Exponential backoff
- Modified input on retry
- Skip non-retryable errors

## Related Agents
- **Frontend Developer Agent**: Generates components
- **Code Review Agent**: Validates code quality
- **Unit Test Agent**: Creates tests
- **Custom Agents**: Extensible plugin system

## Implementation Reference
See: `src/core/orchestrator/workflow-orchestrator.ts`
