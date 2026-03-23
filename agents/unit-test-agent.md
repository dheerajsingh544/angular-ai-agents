# Unit Test Writer Agent

## Agent Metadata
- **Type**: `unit-test`
- **Name**: Unit Test Writer Agent
- **Version**: 1.0.0
- **Trigger**: `@unit-test` or `generate tests` or `write tests`

## Description
Generates comprehensive unit tests for Angular components, services, pipes, and directives. Creates test cases with high coverage including edge cases, mocks, and proper assertions.

## Capabilities
- 🧪 Generate Jasmine/Karma tests
- 🧪 Generate Jest tests
- ✅ Component testing with TestBed
- ✅ Service testing with dependency injection
- ✅ Pipe testing
- ✅ Directive testing
- ✅ Mock creation for dependencies
- ✅ Edge case coverage
- ✅ Target 80%+ code coverage

## Input Schema
```json
{
  "code": "string (required) - Source code to test",
  "filePath": "string (optional) - Path to source file",
  "type": "component | service | pipe | directive",
  "options": {
    "framework": "jasmine | jest (default: jasmine)",
    "coverageTarget": "number (default: 80)",
    "includeMocks": "boolean (default: true)",
    "includeEdgeCases": "boolean (default: true)"
  }
}
```

## Output Schema
```json
{
  "success": "boolean",
  "data": {
    "testCode": "string - Generated test code",
    "filePath": "string - Test file path (.spec.ts)",
    "framework": "string - Test framework used",
    "estimatedCoverage": "number - Estimated coverage %"
  },
  "suggestions": ["string"]
}
```

## Usage Examples

### Example 1: Generate Component Tests
```typescript
const task = {
  type: 'unit-test',
  input: {
    code: `
      @Component({
        selector: 'app-login',
        template: './login.component.html'
      })
      export class LoginComponent implements OnInit {
        @Input() title: string = 'Login';
        @Output() loginSuccess = new EventEmitter<void>();
        
        loginForm: FormGroup;
        
        constructor(private fb: FormBuilder, private authService: AuthService) {}
        
        ngOnInit() {
          this.loginForm = this.fb.group({
            email: ['', Validators.required],
            password: ['', Validators.required]
          });
        }
        
        onSubmit() {
          if (this.loginForm.valid) {
            this.authService.login(this.loginForm.value).subscribe(() => {
              this.loginSuccess.emit();
            });
          }
        }
      }
    `,
    filePath: 'src/app/login/login.component.ts',
    type: 'component',
    options: {
      framework: 'jasmine',
      includeEdgeCases: true
    }
  }
};
```

**Generated Test:**
```typescript
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { FormBuilder } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { of } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceMock: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    authServiceMock = jasmine.createSpyObj('AuthService', ['login']);
    
    await TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      providers: [
        FormBuilder,
        { provide: AuthService, useValue: authServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize login form with email and password controls', () => {
    expect(component.loginForm).toBeDefined();
    expect(component.loginForm.get('email')).toBeDefined();
    expect(component.loginForm.get('password')).toBeDefined();
  });

  it('should have invalid form when empty', () => {
    expect(component.loginForm.valid).toBeFalsy();
  });

  it('should validate required email', () => {
    const email = component.loginForm.get('email');
    email?.setValue('');
    expect(email?.hasError('required')).toBeTruthy();
  });

  it('should call authService.login on valid form submission', () => {
    authServiceMock.login.and.returnValue(of({}));
    
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123'
    });
    
    component.onSubmit();
    
    expect(authServiceMock.login).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    });
  });

  it('should emit loginSuccess on successful login', (done) => {
    authServiceMock.login.and.returnValue(of({}));
    
    component.loginSuccess.subscribe(() => {
      expect(true).toBeTruthy();
      done();
    });
    
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123'
    });
    
    component.onSubmit();
  });

  it('should not call authService when form is invalid', () => {
    component.loginForm.setValue({
      email: '',
      password: ''
    });
    
    component.onSubmit();
    
    expect(authServiceMock.login).not.toHaveBeenCalled();
  });

  // Edge Cases
  describe('Edge Cases', () => {
    it('should handle null title input', () => {
      component.title = null as any;
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });

    it('should handle rapid property changes', () => {
      for (let i = 0; i < 100; i++) {
        fixture.detectChanges();
      }
      expect(component).toBeTruthy();
    });

    it('should clean up on destroy', () => {
      component.ngOnDestroy?.();
      expect(component).toBeTruthy();
    });
  });
});
```

### Example 2: Generate Service Tests
```typescript
const task = {
  type: 'unit-test',
  input: {
    code: `
      @Injectable({ providedIn: 'root' })
      export class AuthService {
        constructor(private http: HttpClient) {}
        
        login(credentials: LoginCredentials): Observable<User> {
          return this.http.post<User>('/api/login', credentials);
        }
        
        logout(): Observable<void> {
          return this.http.post<void>('/api/logout', {});
        }
        
        isAuthenticated(): boolean {
          return !!localStorage.getItem('token');
        }
      }
    `,
    filePath: 'src/app/services/auth.service.ts',
    type: 'service'
  }
};
```

**Generated Test:**
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should send POST request to /api/login', () => {
      const credentials = { email: 'test@example.com', password: 'pass123' };
      const mockUser = { id: 1, email: 'test@example.com' };

      service.login(credentials).subscribe(user => {
        expect(user).toEqual(mockUser);
      });

      const req = httpMock.expectOne('/api/login');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(credentials);
      req.flush(mockUser);
    });

    it('should handle login error', () => {
      const credentials = { email: 'test@example.com', password: 'wrong' };

      service.login(credentials).subscribe(
        () => fail('should have failed'),
        error => expect(error.status).toBe(401)
      );

      const req = httpMock.expectOne('/api/login');
      req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
    });
  });

  describe('logout', () => {
    it('should send POST request to /api/logout', () => {
      service.logout().subscribe(() => {
        expect(true).toBeTruthy();
      });

      const req = httpMock.expectOne('/api/logout');
      expect(req.request.method).toBe('POST');
      req.flush({});
    });
  });

  describe('isAuthenticated', () => {
    it('should return true when token exists', () => {
      localStorage.setItem('token', 'fake-token');
      expect(service.isAuthenticated()).toBeTruthy();
    });

    it('should return false when token does not exist', () => {
      localStorage.removeItem('token');
      expect(service.isAuthenticated()).toBeFalsy();
    });
  });
});
```

### Example 3: Generate Pipe Tests
```typescript
const task = {
  type: 'unit-test',
  input: {
    code: `
      @Pipe({ name: 'truncate' })
      export class TruncatePipe implements PipeTransform {
        transform(value: string, limit: number = 50, trail: string = '...'): string {
          if (!value) return '';
          if (value.length <= limit) return value;
          return value.substring(0, limit) + trail;
        }
      }
    `,
    filePath: 'src/app/pipes/truncate.pipe.ts',
    type: 'pipe'
  }
};
```

**Generated Test:**
```typescript
import { TruncatePipe } from './truncate.pipe';

describe('TruncatePipe', () => {
  let pipe: TruncatePipe;

  beforeEach(() => {
    pipe = new TruncatePipe();
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return original string if shorter than limit', () => {
    const result = pipe.transform('Short text', 50);
    expect(result).toBe('Short text');
  });

  it('should truncate string longer than limit', () => {
    const longText = 'This is a very long text that needs to be truncated';
    const result = pipe.transform(longText, 20);
    expect(result).toBe('This is a very long ...');
  });

  it('should use custom trail', () => {
    const result = pipe.transform('Long text here', 10, '---');
    expect(result).toBe('Long text ---');
  });

  it('should use default limit of 50', () => {
    const text = 'a'.repeat(60);
    const result = pipe.transform(text);
    expect(result.length).toBe(53); // 50 + '...'
  });

  // Edge Cases
  describe('Edge Cases', () => {
    it('should handle null value', () => {
      const result = pipe.transform(null as any);
      expect(result).toBe('');
    });

    it('should handle undefined value', () => {
      const result = pipe.transform(undefined as any);
      expect(result).toBe('');
    });

    it('should handle empty string', () => {
      const result = pipe.transform('');
      expect(result).toBe('');
    });

    it('should handle special characters', () => {
      const result = pipe.transform('!@#$%^&*()', 5);
      expect(result).toBe('!@#$%...');
    });

    it('should be pure by default', () => {
      const value = 'test string';
      const result1 = pipe.transform(value, 10);
      const result2 = pipe.transform(value, 10);
      expect(result1).toEqual(result2);
    });
  });
});
```

## Test Coverage Strategy

### Component Tests Cover:
- ✅ Component creation
- ✅ Template rendering
- ✅ Input/Output properties
- ✅ Event emitters
- ✅ Form validation
- ✅ User interactions
- ✅ Lifecycle hooks
- ✅ Child component integration
- ✅ Async operations

### Service Tests Cover:
- ✅ Service creation
- ✅ Dependency injection
- ✅ HTTP requests (mocked)
- ✅ Error handling
- ✅ Observable streams
- ✅ Business logic
- ✅ State management
- ✅ Side effects

### Pipe Tests Cover:
- ✅ Pipe instantiation
- ✅ Transform logic
- ✅ Parameter variations
- ✅ Default values
- ✅ Null/undefined handling
- ✅ Edge cases
- ✅ Pure/impure behavior

## Mock Strategies

### 1. Service Mocks
```typescript
// Jasmine Spy
const serviceMock = jasmine.createSpyObj('ServiceName', ['method1', 'method2']);

// Jest Mock
const serviceMock = {
  method1: jest.fn(),
  method2: jest.fn()
};
```

### 2. HTTP Mocks
```typescript
// Use HttpTestingController
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

const httpMock = TestBed.inject(HttpTestingController);
const req = httpMock.expectOne('/api/endpoint');
req.flush(mockData);
```

### 3. Router Mocks
```typescript
const routerMock = {
  navigate: jasmine.createSpy('navigate')
};
```

### 4. FormBuilder (Real)
```typescript
// Use real FormBuilder, not mocked
providers: [FormBuilder]
```

## Edge Cases Covered

### 1. Null/Undefined Handling
```typescript
it('should handle null input gracefully', () => {
  component.input = null;
  expect(() => fixture.detectChanges()).not.toThrow();
});
```

### 2. Empty States
```typescript
it('should handle empty array', () => {
  component.items = [];
  fixture.detectChanges();
  expect(component.items.length).toBe(0);
});
```

### 3. Rapid Changes
```typescript
it('should handle rapid property changes', () => {
  for (let i = 0; i < 100; i++) {
    component.value = i;
    fixture.detectChanges();
  }
  expect(component.value).toBe(99);
});
```

### 4. Memory Leaks
```typescript
it('should unsubscribe on destroy', () => {
  const subscription = component['subscription'];
  component.ngOnDestroy();
  expect(subscription.closed).toBeTruthy();
});
```

### 5. Error Conditions
```typescript
it('should handle service error', () => {
  serviceMock.getData.and.returnValue(throwError('Error'));
  component.loadData();
  expect(component.error).toBeTruthy();
});
```

## AI Assistant Prompts

### Trigger Phrases
- "Generate tests for this component"
- "@unit-test write tests for this service"
- "Create unit tests with mocks"
- "Write comprehensive tests"
- "Generate test cases for this pipe"

### Example Conversations

**User**: "Generate tests for my LoginComponent"
```typescript
@Component({...})
export class LoginComponent {
  @Input() title: string;
  @Output() submit = new EventEmitter();
  onSubmit() { this.submit.emit(); }
}
```

**Agent Response**:
```
🧪 Generating tests for LoginComponent...

✅ Created: login.component.spec.ts

📊 Test Coverage:
- ✅ Component creation
- ✅ Input property (title)
- ✅ Output event (submit)
- ✅ onSubmit method
- ✅ Edge cases (null inputs)

🎯 Estimated Coverage: 85%

💡 Tests include:
- Basic creation test
- Input property binding
- Event emission verification
- Edge case handling
```

**User**: "@unit-test Generate service tests with HTTP mocking"

**Agent Response**:
```
🧪 Generating service tests...

✅ Features:
- HttpClientTestingModule configured
- HttpTestingController for request mocking
- Tests for all HTTP methods (GET, POST, PUT, DELETE)
- Error handling tests
- Response verification

📦 Mocked Dependencies:
- HttpClient (using HttpTestingController)

🎯 Estimated Coverage: 90%
```

## Configuration

Add to `.angular-ai-agents.config.json`:
```json
{
  "agents": {
    "unitTest": {
      "enabled": true,
      "options": {
        "framework": "jasmine",
        "coverageTarget": 80,
        "includeMocks": true,
        "includeEdgeCases": true,
        "generateBeforeEach": true,
        "generateAfterEach": true
      }
    }
  }
}
```

## CLI Usage

```bash
# Generate tests for a component
angular-ai-agents test src/app/login/login.component.ts

# Generate tests with Jest
angular-ai-agents test src/app/auth.service.ts --framework jest

# Generate tests with high coverage target
angular-ai-agents test src/app/pipes/truncate.pipe.ts --coverage 90

# Generate tests for entire directory
angular-ai-agents test src/app/shared --recursive
```

## Integration with Other Agents

### Workflow Example:
1. **Frontend Agent** generates component
2. **Unit Test Agent** generates tests
3. **Code Review Agent** reviews test quality

```typescript
// Orchestrator workflow
const workflow = {
  tasks: [
    { type: 'frontend', input: { componentName: 'Login' } },
    { type: 'unit-test', input: { code: generatedCode } },
    { type: 'code-review', input: { code: testCode } }
  ]
};
```

## Best Practices

### DO ✅
- Test behavior, not implementation
- Use descriptive test names
- Mock external dependencies
- Test edge cases
- Clean up after each test
- Use `beforeEach` for setup
- Test async code properly

### DON'T ❌
- Test private methods directly
- Over-mock (use real objects when simple)
- Write brittle tests
- Ignore test failures
- Skip edge cases
- Forget to verify HTTP mocks

## Related Agents
- **Frontend Developer Agent**: Generates code to test
- **Code Review Agent**: Reviews test quality
- **Orchestrator**: Chains code generation and testing

## Implementation Reference
See: `src/agents/unit-test/unit-test-agent.ts`
