# Configuration Examples

## Example 1: With Figma MCP Integration

```json
{
  "figma": {
    "enabled": true,
    "apiToken": "figd_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "fileKey": "ABC123XYZ",
    "version": "v1"
  },
  "mcp": {
    "enabled": true
  },
  "parsing": {
    "convertColors": true,
    "convertSpacing": true,
    "convertTypography": true,
    "preserveLayerNames": true,
    "extractComponents": true,
    "generateResponsive": true
  },
  "angular": {
    "componentPrefix": "app",
    "styleFormat": "scss",
    "standalone": true,
    "changeDetection": "OnPush",
    "generateTests": true
  }
}
```

## Example 2: Without Figma (Code Review & Testing Only)

```json
{
  "figma": {
    "enabled": false
  },
  "mcp": {
    "enabled": false
  },
  "angular": {
    "componentPrefix": "app",
    "styleFormat": "scss",
    "standalone": true,
    "changeDetection": "OnPush",
    "generateTests": true
  }
}
```

## Example 3: Custom Angular Preferences

```json
{
  "figma": {
    "enabled": false
  },
  "angular": {
    "componentPrefix": "my",
    "styleFormat": "css",
    "standalone": false,
    "changeDetection": "Default",
    "generateTests": false
  },
  "agents": {
    "codeReview": {
      "strict": true,
      "checkAccessibility": true
    },
    "unitTest": {
      "framework": "jest",
      "coverageTarget": 90
    }
  }
}
```

## Environment Variables (.env)

```bash
# Figma API Configuration
FIGMA_API_TOKEN=figd_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
FIGMA_FILE_KEY=ABC123XYZ

# Optional: Node Environment
NODE_ENV=development
```

## MCP Server Configuration (mcp-config.json)

```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-figma"],
      "env": {
        "FIGMA_API_TOKEN": "${FIGMA_API_TOKEN}"
      }
    }
  }
}
```
