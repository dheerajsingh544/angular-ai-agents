<div align="center">
  <img src="../Angular_Ninja.png" alt="Angular Ninja Logo" width="200"/>
  
  # Figma MCP Integration Guide 🥷
  
  ### Convert Figma Designs to Angular Components
  
</div>

---

This guide explains how to set up and use Figma Model Context Protocol (MCP) with Angular Ninja.

## 🎨 What is Figma MCP?

Figma MCP allows AI assistants (like Claude, GitHub Copilot) to read Figma designs directly and convert them into Angular components.

---

## 🚀 Quick Setup

### 1. Get Your Figma API Token

1. Go to [Figma Settings](https://www.figma.com/settings)
2. Scroll to **Personal Access Tokens**
3. Click **Generate new token**
4. Copy the token (you won't see it again!)

### 2. Find Your Figma File Key

Your Figma file URL looks like:
```
https://www.figma.com/file/ABC123DEF456/MyDesign
```

The File Key is: `ABC123DEF456`

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```bash
FIGMA_API_TOKEN=figd_your_actual_token_here
FIGMA_FILE_KEY=ABC123DEF456
```

### 4. Install Figma MCP Server (Optional)

If using Claude Desktop or similar:

```bash
npm install -g @modelcontextprotocol/server-figma
```

---

## 📋 Configuration Options

Edit `.figma-mcp.config.json` to customize behavior:

### Figma Settings
```json
{
  "figma": {
    "enabled": true,
    "apiToken": "${FIGMA_API_TOKEN}",
    "fileKey": "${FIGMA_FILE_KEY}"
  }
}
```

### Parsing Options
```json
{
  "parsing": {
    "convertColors": true,        // Extract color values
    "convertSpacing": true,       // Extract padding/margins
    "convertTypography": true,    // Extract font styles
    "preserveLayerNames": true,   // Use Figma layer names
    "extractComponents": true,    // Identify reusable components
    "generateResponsive": true    // Add responsive styles
  }
}
```

### Angular Output Settings
```json
{
  "angular": {
    "componentPrefix": "app",           // Component selector prefix
    "styleFormat": "scss",              // css, scss, or sass
    "standalone": true,                 // Generate standalone components
    "changeDetection": "OnPush",        // OnPush or Default
    "generateTests": true               // Generate .spec.ts files
  }
}
```

---

## 🎯 Usage Examples

### Example 1: Generate Component from Figma URL

**With AI Assistant (Claude/Copilot):**
```
@frontend Generate a login component from this Figma design:
https://www.figma.com/file/ABC123/LoginPage
```

**Agent Response:**
```
🎨 Fetching Figma design...
✅ Found: Login Page (3 frames, 12 elements)

🔄 Converting to Angular...
✅ Generated LoginComponent:
   - login.component.ts
   - login.component.html
   - login.component.scss
   - login.component.spec.ts

📊 Design Details:
   Colors: #2196F3 (primary), #FFFFFF (background)
   Typography: Roboto, 16px base
   Spacing: 24px padding, 16px gaps
```

### Example 2: Generate from Figma Frame

**Specify a specific frame:**
```
@frontend Build the "User Profile Card" frame from Figma file ABC123
```

### Example 3: Update Existing Component

```
@frontend Update LoginComponent to match the latest Figma design
```

---

## 🔧 Figma MCP JSON Format

When providing Figma data directly to agents, use this structure:

```json
{
  "name": "Login Page",
  "type": "FRAME",
  "children": [
    {
      "name": "Email Input",
      "type": "RECTANGLE",
      "fills": [{ "type": "SOLID", "color": { "r": 1, "g": 1, "b": 1 } }],
      "cornerRadius": 8,
      "constraints": { "horizontal": "STRETCH" },
      "absoluteBoundingBox": { "x": 0, "y": 0, "width": 320, "height": 48 }
    },
    {
      "name": "Submit Button",
      "type": "RECTANGLE",
      "fills": [{ "type": "SOLID", "color": { "r": 0.13, "g": 0.59, "b": 0.95 } }],
      "cornerRadius": 4,
      "absoluteBoundingBox": { "x": 0, "y": 64, "width": 320, "height": 48 }
    }
  ],
  "backgroundColor": { "r": 0.96, "g": 0.96, "b": 0.96 },
  "layoutMode": "VERTICAL",
  "primaryAxisAlignItems": "CENTER",
  "counterAxisAlignItems": "CENTER",
  "paddingLeft": 24,
  "paddingRight": 24,
  "paddingTop": 32,
  "paddingBottom": 32,
  "itemSpacing": 16
}
```

---

## 🎨 Supported Figma Elements

| Figma Element | Angular Output | Notes |
|---------------|----------------|-------|
| FRAME | `<div>` container | Uses flexbox layout |
| TEXT | `<span>`, `<h1>-<h6>`, `<p>` | Based on font size/weight |
| RECTANGLE | `<div>`, `<button>`, `<input>` | Context-aware conversion |
| COMPONENT | Reusable Angular component | If marked as component in Figma |
| GROUP | `<div>` wrapper | Preserves grouping |
| AUTO LAYOUT | Flexbox styles | Converts to CSS flex properties |

---

## 🎨 Style Conversion

### Colors
```
Figma: { r: 0.13, g: 0.59, b: 0.95 }
↓
SCSS: #2196F3
```

### Spacing
```
Figma: paddingLeft: 24
↓
SCSS: padding-left: 24px;
```

### Typography
```
Figma: fontSize: 16, fontWeight: 700, fontFamily: "Roboto"
↓
SCSS:
  font-size: 16px;
  font-weight: 700;
  font-family: 'Roboto', sans-serif;
```

### Layout
```
Figma: layoutMode: "VERTICAL", itemSpacing: 16
↓
SCSS:
  display: flex;
  flex-direction: column;
  gap: 16px;
```

---

## 🔌 Claude Desktop Integration

To use with Claude Desktop, add to your `claude_desktop_config.json`:

### macOS Location
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

### Windows Location
```
%APPDATA%\Claude\claude_desktop_config.json
```

### Configuration
```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-figma"],
      "env": {
        "FIGMA_API_TOKEN": "your_token_here"
      }
    }
  }
}
```

---

## 🤖 GitHub Copilot Integration

1. Install the Figma extension for VS Code
2. Link your Figma account
3. Reference agents in comments:

```typescript
// @frontend Generate login component from Figma
// File: https://www.figma.com/file/ABC123/LoginPage
```

---

## 🧪 Testing Figma Integration

### Test 1: Verify Configuration
```bash
# Check if config file exists
cat .figma-mcp.config.json

# Check environment variables
echo $FIGMA_API_TOKEN
echo $FIGMA_FILE_KEY
```

### Test 2: Test Figma API Access
```bash
curl -H "X-Figma-Token: YOUR_TOKEN" \
  "https://api.figma.com/v1/files/YOUR_FILE_KEY"
```

### Test 3: Test with Agent
```
@frontend Test Figma integration by fetching design ABC123
```

---

## 🛠️ Troubleshooting

### Issue: "Invalid Figma token"
**Solution:** 
- Regenerate token in Figma settings
- Update `.env` file
- Ensure no extra spaces in token

### Issue: "File not found"
**Solution:**
- Verify file key in URL
- Ensure you have access to the file
- Check if file is in a team workspace

### Issue: "MCP server not responding"
**Solution:**
```bash
# Reinstall MCP server
npm install -g @modelcontextprotocol/server-figma

# Check if it runs
npx @modelcontextprotocol/server-figma --version
```

### Issue: "Failed to parse Figma data"
**Solution:**
- Ensure Figma file has proper structure
- Check if frames are named correctly
- Verify layout settings in Figma

---

## 📚 Additional Resources

- [Figma API Documentation](https://www.figma.com/developers/api)
- [Model Context Protocol Docs](https://modelcontextprotocol.io)
- [Angular Best Practices](https://angular.io/guide/styleguide)

---

## 🎯 Best Practices

### 1. **Organize Figma Frames**
- Use clear, descriptive names
- Group related elements
- Use Auto Layout for containers

### 2. **Component Naming**
- Use PascalCase: `UserProfileCard`
- Be specific: `LoginButton` not just `Button`
- Indicate reusability: `SharedButton`

### 3. **Color Variables**
- Define color styles in Figma
- Use semantic names: `Primary`, `Secondary`
- Agents will extract to SCSS variables

### 4. **Typography Styles**
- Define text styles in Figma
- Use consistent naming
- Include responsive sizes

### 5. **Spacing System**
- Use 8px grid system
- Apply consistent padding
- Use Auto Layout spacing

---

## 🔐 Security Notes

⚠️ **Never commit `.env` file to Git**
- Always use `.env.example` for templates
- Add `.env` to `.gitignore`
- Rotate tokens regularly

⚠️ **Token Permissions**
- Use read-only tokens when possible
- Don't share tokens publicly
- Revoke unused tokens

---

## 📝 Example Workflow

```bash
# 1. Set up environment
cp .env.example .env
# Edit .env with your credentials

# 2. Open your Angular project
cd my-angular-app

# 3. Reference the agent markdown files
# Add to your project or use directly from angular-ai-agents/agents/

# 4. Use with AI assistant
@frontend Generate dashboard from Figma file ABC123

# 5. Review generated code
ls src/app/dashboard/

# 6. Test the component
ng serve
```

---

## 🎉 Success Indicators

When properly configured, you should see:

✅ AI assistant can fetch Figma designs  
✅ Designs convert to Angular components  
✅ Styles match pixel-perfect  
✅ Colors extracted correctly  
✅ Spacing preserved  
✅ Typography applied  
✅ Responsive classes added  
✅ Tests generated  

---

## 💬 Support

If you need help:
1. Check troubleshooting section above
2. Verify your configuration files
3. Test Figma API access manually
4. Review agent markdown files for examples

---

<div align="center">
  <img src="../Angular_Ninja.png" alt="Angular Ninja" width="120"/>
  
  ### 🥷 Angular Ninja - Build Smarter, Not Harder
  
  [Back to Main Docs](../README.md) • [Quick Start](../QUICKSTART.md) • [Agent Documentation](../agents/README.md)
  
</div>
