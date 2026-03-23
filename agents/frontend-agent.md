# Frontend Developer Agent

## Agent Metadata
- **Type**: `frontend`
- **Name**: Frontend Developer Agent
- **Version**: 1.0.0
- **Trigger**: `@frontend` or `generate component` or `build UI`

## Description
Generates Angular UI components from requirements or Figma MCP data. Creates reusable, responsive components with SCSS styling following Angular best practices.

## Capabilities
- 🎨 Generate Angular components from text requirements
- 🎨 Convert Figma designs to Angular components
- ✅ Create responsive, accessible UI components
- ✅ Use existing shared components when available
- ✅ Generate SCSS styles (no external UI libraries)
- ✅ Follow Angular best practices
- ✅ Create standalone or module-based components
- ✅ Generate component templates, styles, and TypeScript code

## Input Schema
```json
{
  "requirements": "string (optional) - Text description of the component",
  "figmaDesign": "IFigmaDesign (optional) - Figma MCP data",
  "componentName": "string (required) - Name of the component",
  "options": {
    "selector": "string (optional) - Component selector",
    "standalone": "boolean (default: false)",
    "changeDetection": "Default | OnPush (default: OnPush)",
    "styleFormat": "scss | css | sass (default: scss)",
    "includeTests": "boolean (default: true)",
    "useExistingComponents": "boolean (default: true)"
  }
}
```

## Output Schema
```json
{
  "success": "boolean",
  "data": {
    "componentCode": "string - TypeScript component code",
    "templateCode": "string - HTML template",
    "styleCode": "string - SCSS/CSS styles",
    "testCode": "string (optional) - Unit test code",
    "filePaths": {
      "component": "string",
      "template": "string",
      "style": "string",
      "test": "string"
    },
    "reusedComponents": ["string - List of existing components used"]
  },
  "suggestions": ["string"]
}
```

## Usage Examples

### Example 1: Generate Login Component from Requirements
```typescript
const task = {
  type: 'frontend',
  input: {
    requirements: `
      Create a login page with:
      - Email input field
      - Password input field
      - "Remember me" checkbox
      - Login button
      - "Forgot password?" link
      - Responsive design
      - Form validation
    `,
    componentName: 'LoginComponent',
    options: {
      selector: 'app-login',
      standalone: true,
      changeDetection: 'OnPush',
      useExistingComponents: true
    }
  }
};
```

**Expected Output:**
```typescript
// login.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      // Handle login
    }
  }
}
```

### Example 2: Generate UI from Figma Design
```typescript
const task = {
  type: 'frontend',
  input: {
    figmaDesign: {
      document: {
        id: 'login-page',
        name: 'Login Page',
        type: 'FRAME',
        children: [/* Figma nodes */],
        styles: {
          backgroundColor: '#f5f5f5',
          padding: '40px'
        }
      },
      components: [],
      styles: {}
    },
    componentName: 'LoginComponent',
    options: {
      useExistingComponents: true
    }
  }
};
```

### Example 3: Generate Card Component (Reusable)
```typescript
const task = {
  type: 'frontend',
  input: {
    requirements: `
      Create a reusable card component with:
      - Header slot
      - Content slot
      - Footer slot (optional)
      - Configurable shadow
      - Hover effect
    `,
    componentName: 'CardComponent',
    options: {
      selector: 'app-card',
      standalone: true
    }
  }
};
```

## Features

### 1. Component Generation
- **TypeScript Class**: With proper decorators and lifecycle hooks
- **HTML Template**: Semantic, accessible markup
- **SCSS Styles**: Modern, responsive styles
- **Unit Tests**: Comprehensive test coverage

### 2. Figma Integration
- Parse Figma MCP JSON data
- Extract layout, spacing, typography, colors
- Convert to Angular component structure
- Generate pixel-perfect designs
- Maintain design system consistency

### 3. Smart Component Reuse
Before creating new components, the agent checks for:
- Existing button components
- Existing input/form components
- Existing card/container components
- Shared utilities and directives
- Global styles and variables

### 4. Best Practices
- ✅ OnPush change detection for performance
- ✅ Standalone components (Angular 14+)
- ✅ Reactive forms for complex forms
- ✅ Template-driven forms for simple forms
- ✅ Accessibility (ARIA labels, semantic HTML)
- ✅ Responsive design (mobile-first)
- ✅ BEM or custom naming conventions
- ✅ SCSS variables from global styles

## Generated Component Structure

```
login/
├── login.component.ts       # Component class
├── login.component.html     # Template
├── login.component.scss     # Styles
└── login.component.spec.ts  # Tests
```

## Figma MCP Integration

### Supported Figma Elements
| Figma Type | Angular Output |
|------------|----------------|
| FRAME | `<div>` container |
| TEXT | `<span>` or heading tags |
| BUTTON | `<button>` with classes |
| INPUT | `<input>` with form controls |
| GROUP | `<div>` with flex layout |
| COMPONENT | Reusable Angular component |

### Style Mapping
| Figma Property | CSS Property |
|----------------|--------------|
| backgroundColor | background-color |
| color | color |
| fontSize | font-size |
| fontWeight | font-weight |
| padding | padding |
| border | border |
| borderRadius | border-radius |
| layoutMode: HORIZONTAL | flex-direction: row |
| layoutMode: VERTICAL | flex-direction: column |

## Responsive Design Strategy

```scss
// Mobile first approach
.component {
  // Base mobile styles
  padding: 16px;
  
  // Tablet
  @media (min-width: 768px) {
    padding: 24px;
  }
  
  // Desktop
  @media (min-width: 1024px) {
    padding: 32px;
  }
}
```

## Accessibility Features

### Generated Components Include:
- ✅ Semantic HTML5 elements
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Color contrast compliance
- ✅ Alt text for images

### Example:
```html
<button 
  type="button"
  class="primary-button"
  aria-label="Submit login form"
  [disabled]="loginForm.invalid">
  Login
</button>
```

## SCSS Architecture

### Variable Usage
```scss
// Reuse global variables
@import 'variables';

.login-component {
  background-color: $background-primary;
  padding: $spacing-lg;
  border-radius: $border-radius-md;
  
  .login-button {
    background-color: $color-primary;
    color: $color-white;
  }
}
```

### Mixin Usage
```scss
@import 'mixins';

.card {
  @include flex-center;
  @include box-shadow-md;
  @include responsive-padding;
}
```

## Component Reuse Detection

The agent analyzes the project and suggests reusing:

### Existing Buttons
```typescript
// Instead of creating:
<button class="primary-btn">Submit</button>

// Agent suggests:
<app-button [variant]="'primary'">Submit</app-button>
```

### Existing Inputs
```typescript
// Instead of creating:
<input type="email" [(ngModel)]="email">

// Agent suggests:
<app-input [type]="'email'" [(value)]="email" [label]="'Email'"></app-input>
```

### Existing Cards
```typescript
// Instead of creating:
<div class="card">...</div>

// Agent suggests:
<app-card>
  <ng-container header>Title</ng-container>
  <ng-container content>Body</ng-container>
</app-card>
```

## AI Assistant Prompts

### Trigger Phrases
- "Create a login component"
- "@frontend generate signup page"
- "Build a dashboard UI"
- "Convert this Figma design to Angular"
- "Generate a contact form component"

### Example Conversations

**User**: "Create a profile card component that shows user avatar, name, and bio"

**Agent Response**:
```
🎨 Generating ProfileCardComponent...

✅ Created files:
- profile-card.component.ts
- profile-card.component.html
- profile-card.component.scss
- profile-card.component.spec.ts

📦 Features:
- Displays user avatar with fallback
- Shows user name and bio
- Responsive design
- Accessibility compliant
- OnPush change detection

💡 Reused:
- app-avatar component from shared/
- $avatar-size variable from global styles
```

**User**: "Build a login page using this Figma design" [attaches Figma MCP JSON]

**Agent Response**:
```
🎨 Converting Figma design to Angular...

✅ Parsed Figma structure:
- Login form container
- Email input field
- Password input field
- Submit button
- Remember me checkbox

✅ Generated LoginComponent with:
- Pixel-perfect layout matching Figma
- Extracted colors: #2196F3 (primary), #ffffff (background)
- Spacing: 24px gap, 16px padding
- Typography: Roboto, 14px base size

💡 Suggestions:
- Used existing app-input component for form fields
- Applied global button styles
- Added form validation
```

## Configuration

Add to `.angular-ai-agents.config.json`:
```json
{
  "agents": {
    "frontend": {
      "enabled": true,
      "options": {
        "defaultChangeDetection": "OnPush",
        "defaultStyleFormat": "scss",
        "createStandalone": true,
        "includeTests": true,
        "useExistingComponents": true,
        "selectorPrefix": "app"
      },
      "figma": {
        "enabled": true,
        "autoConvertColors": true,
        "autoConvertSpacing": true,
        "preserveNames": true
      }
    }
  }
}
```

## CLI Usage

```bash
# Generate component from requirements
angular-ai-agents generate component Login --requirements "Login form with email and password"

# Generate from Figma
angular-ai-agents generate component Login --figma ./designs/login.json

# Generate standalone component
angular-ai-agents generate component Card --standalone --reusable

# Generate with custom options
angular-ai-agents generate component Dashboard --change-detection OnPush --style scss
```

## Integration with Other Agents

### Workflow Example:
1. **Frontend Agent** generates component code
2. **Code Review Agent** validates the code
3. **Unit Test Agent** generates comprehensive tests
4. **Orchestrator** refines and optimizes the output

```typescript
// Orchestrator chains agents
const workflow = orchestrator.createWorkflow(
  'Create login page with tests',
  {
    requirements: 'Login page with email/password',
    componentName: 'LoginComponent'
  }
);

// Execution flow:
// 1. Frontend Agent → Generates component
// 2. Code Review Agent → Validates code
// 3. Unit Test Agent → Generates tests
// 4. Code Review Agent → Reviews tests
```

## Related Agents
- **Code Review Agent**: Reviews generated code
- **Unit Test Agent**: Generates tests for components
- **Orchestrator**: Coordinates the full workflow

## Implementation Reference
See: `src/agents/frontend/frontend-agent.ts`
