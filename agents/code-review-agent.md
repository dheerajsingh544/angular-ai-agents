# Code Review Agent

## Agent Metadata
- **Type**: `code-review`
- **Name**: Code Review Agent
- **Version**: 1.0.0
- **Trigger**: `@code-review` or `review code`

## Description
Reviews Angular code for best practices, naming conventions, duplication, and reusability opportunities. Ensures code quality and consistency across the Angular project.

## Capabilities
- ✅ Check Angular naming conventions
- ✅ Verify Angular best practices
- ✅ Detect code duplication
- ✅ Identify reusability opportunities
- ✅ Accessibility validation (a11y)
- ✅ TypeScript type safety checking
- ✅ Performance optimization suggestions

## Input Schema
```json
{
  "code": "string (required) - The code to review",
  "filePath": "string (optional) - Path to the file being reviewed",
  "options": {
    "checkBestPractices": "boolean (default: true)",
    "checkNamingConventions": "boolean (default: true)",
    "checkDuplication": "boolean (default: true)",
    "checkReusability": "boolean (default: true)",
    "checkAccessibility": "boolean (default: true)",
    "strict": "boolean (default: false) - Treat warnings as errors"
  }
}
```

## Output Schema
```json
{
  "success": "boolean",
  "data": {
    "issues": [
      {
        "severity": "error | warning | info",
        "message": "string",
        "file": "string",
        "line": "number (optional)",
        "suggestion": "string (optional)"
      }
    ],
    "summary": {
      "errors": "number",
      "warnings": "number",
      "infos": "number"
    }
  },
  "warnings": ["string"],
  "suggestions": ["string"]
}
```

## Usage Examples

### Example 1: Review a Component
```typescript
const task = {
  type: 'code-review',
  input: {
    code: `
      @Component({
        selector: 'login-form',
        template: './login.component.html'
      })
      export class LoginForm {
        // Component code
      }
    `,
    filePath: 'src/app/login/login.component.ts',
    options: {
      strict: true
    }
  }
};
```

**Expected Issues:**
- ❌ Component should end with "Component" suffix
- ⚠️ Selector should have prefix (e.g., 'app-login-form')
- ℹ️ Consider using OnPush change detection

### Example 2: Check for Duplication
```typescript
const task = {
  type: 'code-review',
  input: {
    code: componentCode,
    filePath: 'src/app/shared/button/button.component.ts',
    options: {
      checkDuplication: true
    }
  }
};
```

## Best Practices Checked

### 1. Naming Conventions
- **Components**: Must end with `Component` (e.g., `LoginComponent`)
- **Services**: Must end with `Service` (e.g., `AuthService`)
- **Directives**: Must end with `Directive` (e.g., `HighlightDirective`)
- **Pipes**: Must end with `Pipe` (e.g., `DateFormatPipe`)
- **Selectors**: Use kebab-case with prefix (e.g., `app-login-form`)
- **Variables**: Use camelCase (e.g., `userName`)

### 2. Angular Best Practices
- ✅ Use OnPush change detection for performance
- ✅ Implement lifecycle interfaces (OnInit, OnDestroy)
- ✅ Unsubscribe from observables (use takeUntil, async pipe)
- ✅ Avoid direct DOM manipulation (use ViewChild, Renderer2)
- ✅ Use proper TypeScript types (avoid `any`)
- ✅ Use @Injectable decorator on services
- ✅ Import required modules (HttpClientModule, etc.)

### 3. Code Duplication
- Check against existing components with same name
- Check for duplicate selectors
- Check for duplicate service names
- Check for duplicate utility functions
- Suggest reusing existing shared components

### 4. Reusability
- Identify components that could use shared components
- Suggest moving reusable components to shared module
- Check for repeated HTTP logic (extract to service)
- Check for inline styles (use external SCSS)

### 5. Accessibility
- Images must have alt text
- Icon-only buttons need aria-label
- Form inputs should have labels
- Semantic HTML elements
- Keyboard navigation support

## Integration with Project Context

The agent uses the project context to:
1. **Check for existing components** with the same name/selector
2. **Identify shared components** that could be reused
3. **Detect duplicate services** or utilities
4. **Suggest existing utilities** instead of creating new ones

## Error Severity Levels

- **ERROR** (❌): Critical issues that must be fixed
  - Duplicate component names
  - Missing required decorators
  - Direct DOM manipulation
  - Naming convention violations (strict mode)

- **WARNING** (⚠️): Important issues that should be fixed
  - Missing lifecycle interfaces
  - Unsubscribed observables
  - Naming convention violations
  - Missing accessibility attributes
  - Excessive use of `any` type

- **INFO** (ℹ️): Suggestions for improvement
  - Performance optimizations (OnPush)
  - Reusability opportunities
  - Style organization
  - Code organization

## AI Assistant Prompts

When using this agent with AI assistants:

### Trigger Phrases
- "Review this Angular code"
- "@code-review check this component"
- "Check this code for best practices"
- "Is this following Angular conventions?"
- "Review my component for issues"

### Example Conversations

**User**: "Review this component and check for issues"
```typescript
@Component({ selector: 'btn', template: '...' })
export class Btn { }
```

**Agent Response**:
```
🔍 Code Review Results:
❌ 2 errors, ⚠️ 1 warning

ERRORS:
1. Component class "Btn" should end with "Component"
2. Component class "Btn" should use PascalCase

WARNINGS:
1. Selector "btn" should have a prefix (e.g., app-btn)

💡 Suggestions:
- Rename to "ButtonComponent"
- Use selector "app-button"
- Consider using OnPush change detection
```

## Configuration

Add to `.angular-ai-agents.config.json`:
```json
{
  "agents": {
    "codeReview": {
      "enabled": true,
      "options": {
        "strict": false,
        "checkBestPractices": true,
        "checkNamingConventions": true,
        "checkDuplication": true,
        "checkReusability": true,
        "checkAccessibility": true
      }
    }
  }
}
```

## CLI Usage

```bash
# Review a specific file
angular-ai-agents review src/app/login/login.component.ts

# Review with strict mode
angular-ai-agents review src/app/login/login.component.ts --strict

# Review entire directory
angular-ai-agents review src/app/shared --recursive
```

## Related Agents
- **Frontend Developer Agent**: Generates code that this agent can review
- **Unit Test Agent**: Creates tests for reviewed code
- **Orchestrator**: Chains code generation → review → test generation

## Implementation Reference
See: `src/agents/code-review/code-review-agent.ts`
