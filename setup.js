#!/usr/bin/env node

/**
 * Interactive setup script for angular-ai-agents
 * Prompts user for Figma MCP configuration (optional)
 */

const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  gray: '\x1b[90m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(`${colors.cyan}${prompt}${colors.reset}`, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function setup() {
  console.clear();
  
  // Angular Ninja ASCII Art Logo
  log('', 'cyan');
  log('     █████╗ ███╗   ██╗ ██████╗ ██╗   ██╗██╗      █████╗ ██████╗ ', 'cyan');
  log('    ██╔══██╗████╗  ██║██╔════╝ ██║   ██║██║     ██╔══██╗██╔══██╗', 'cyan');
  log('    ███████║██╔██╗ ██║██║  ███╗██║   ██║██║     ███████║██████╔╝', 'cyan');
  log('    ██╔══██║██║╚██╗██║██║   ██║██║   ██║██║     ██╔══██║██╔══██╗', 'cyan');
  log('    ██║  ██║██║ ╚████║╚██████╔╝╚██████╔╝███████╗██║  ██║██║  ██║', 'cyan');
  log('    ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝  ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝', 'cyan');
  log('', 'cyan');
  log('            ███╗   ██╗██╗███╗   ██╗     ██╗ █████╗               ', 'green');
  log('            ████╗  ██║██║████╗  ██║     ██║██╔══██╗              ', 'green');
  log('            ██╔██╗ ██║██║██╔██╗ ██║     ██║███████║              ', 'green');
  log('            ██║╚██╗██║██║██║╚██╗██║██   ██║██╔══██║              ', 'green');
  log('            ██║ ╚████║██║██║ ╚████║╚█████╔╝██║  ██║              ', 'green');
  log('            ╚═╝  ╚═══╝╚═╝╚═╝  ╚═══╝ ╚════╝ ╚═╝  ╚═╝              ', 'green');
  log('', 'reset');
  log('        🥷 AI-Powered Angular Agent System - Setup Wizard 🥷      ', 'yellow');
  log('', 'reset');
  log('══════════════════════════════════════════════════════════════════', 'bright');
  console.log();
  
  log('Welcome! Let\'s set up your Angular Ninja AI Agent system.', 'green');
  console.log();
  
  // Ask if user wants to configure Figma MCP
  log('📋 Figma MCP Integration (Optional)', 'yellow');
  log('   Figma MCP allows agents to convert Figma designs to Angular components.', 'gray');
  console.log();
  
  const wantsFigma = await question('Would you like to configure Figma MCP integration? (y/n) [n]: ');
  
  let config = {
    figma: {
      enabled: false,
      apiToken: '',
      fileKey: ''
    },
    mcp: {
      enabled: false
    },
    parsing: {
      convertColors: true,
      convertSpacing: true,
      convertTypography: true,
      preserveLayerNames: true,
      extractComponents: true,
      generateResponsive: true
    },
    mapping: {
      colorFormat: 'hex',
      spacingUnit: 'px',
      fontSizeUnit: 'px',
      layoutMode: 'flexbox'
    },
    angular: {
      componentPrefix: 'app',
      styleFormat: 'scss',
      standalone: true,
      changeDetection: 'OnPush',
      generateTests: true
    }
  };
  
  if (wantsFigma.toLowerCase() === 'y' || wantsFigma.toLowerCase() === 'yes') {
    console.log();
    log('Great! Let\'s configure Figma MCP.', 'green');
    console.log();
    
    // Get Figma API Token
    log('🔑 Figma API Token', 'yellow');
    log('   Get your token from: https://www.figma.com/developers/api#access-tokens', 'gray');
    const apiToken = await question('Enter your Figma API token (or press Enter to skip): ');
    
    if (apiToken) {
      config.figma.enabled = true;
      config.figma.apiToken = apiToken;
      config.mcp.enabled = true;
      
      console.log();
      
      // Get Figma File Key (optional)
      log('📁 Default Figma File Key (Optional)', 'yellow');
      log('   You can set a default file key or provide it later per project.', 'gray');
      log('   File key is in the URL: figma.com/file/FILE_KEY/...', 'gray');
      const fileKey = await question('Enter default Figma file key (or press Enter to skip): ');
      
      if (fileKey) {
        config.figma.fileKey = fileKey;
      }
      
      console.log();
      
      // Angular preferences
      log('⚙️  Angular Component Preferences', 'yellow');
      
      const prefix = await question(`Component selector prefix [${config.angular.componentPrefix}]: `);
      if (prefix) config.angular.componentPrefix = prefix;
      
      const styleFormat = await question(`Style format (scss/css/sass) [${config.angular.styleFormat}]: `);
      if (styleFormat) config.angular.styleFormat = styleFormat;
      
      const standalone = await question(`Use standalone components? (y/n) [${config.angular.standalone ? 'y' : 'n'}]: `);
      if (standalone.toLowerCase() === 'n' || standalone.toLowerCase() === 'no') {
        config.angular.standalone = false;
      }
      
      console.log();
      log('✅ Figma MCP configuration completed!', 'green');
    } else {
      console.log();
      log('⏭️  Skipping Figma MCP configuration. You can set it up later.', 'yellow');
    }
  } else {
    console.log();
    log('⏭️  Skipping Figma MCP configuration.', 'yellow');
    log('   You can enable it later by running: npm run setup', 'gray');
  }
  
  console.log();
  
  // Create config directory in user's workspace
  const configDir = path.join(process.cwd(), '.angular-ai-agents');
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }
  
  // Save configuration
  const configPath = path.join(configDir, 'config.json');
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  
  log('📝 Configuration saved to: .angular-ai-agents/config.json', 'green');
  console.log();
  
  // Create .env file if Figma is enabled
  if (config.figma.enabled && config.figma.apiToken) {
    const envPath = path.join(configDir, '.env');
    const envContent = `# Figma MCP Configuration
FIGMA_API_TOKEN=${config.figma.apiToken}
${config.figma.fileKey ? `FIGMA_FILE_KEY=${config.figma.fileKey}` : '# FIGMA_FILE_KEY=your-file-key-here'}
`;
    fs.writeFileSync(envPath, envContent);
    log('🔐 Environment variables saved to: .angular-ai-agents/.env', 'green');
    console.log();
  }
  
  // Copy agent markdown files to workspace
  log('📚 Setting up agent definitions...', 'cyan');
  
  const agentsDir = path.join(process.cwd(), '.angular-ai-agents', 'agents');
  if (!fs.existsSync(agentsDir)) {
    fs.mkdirSync(agentsDir, { recursive: true });
  }
  
  const sourceAgentsDir = path.join(__dirname, 'agents');
  if (fs.existsSync(sourceAgentsDir)) {
    const agentFiles = fs.readdirSync(sourceAgentsDir).filter(f => f.endsWith('.md'));
    
    agentFiles.forEach(file => {
      const source = path.join(sourceAgentsDir, file);
      const dest = path.join(agentsDir, file);
      fs.copyFileSync(source, dest);
      log(`   ✓ ${file}`, 'gray');
    });
    
    log('✅ Agent definitions copied to: .angular-ai-agents/agents/', 'green');
  }
  
  console.log();
  log('', 'green');
  log('    ███████╗██╗   ██╗ ██████╗ ██████╗███████╗███████╗███████╗██╗', 'green');
  log('    ██╔════╝██║   ██║██╔════╝██╔════╝██╔════╝██╔════╝██╔════╝██║', 'green');
  log('    ███████╗██║   ██║██║     ██║     █████╗  ███████╗███████╗██║', 'green');
  log('    ╚════██║██║   ██║██║     ██║     ██╔══╝  ╚════██║╚════██║╚═╝', 'green');
  log('    ███████║╚██████╔╝╚██████╗╚██████╗███████╗███████║███████║██╗', 'green');
  log('    ╚══════╝ ╚═════╝  ╚═════╝ ╚═════╝╚══════╝╚══════╝╚══════╝╚═╝', 'green');
  log('', 'green');
  log('            🎉 Angular Ninja Setup Complete! 🥷              ', 'bright');
  log('', 'reset');
  log('══════════════════════════════════════════════════════════════════', 'bright');
  console.log();
  
  log('Next Steps:', 'cyan');
  console.log();
  log('1️⃣  Reference agents in your AI assistant:', 'yellow');
  log('   "@orchestrator build a login page"', 'gray');
  log('   "@frontend create a card component"', 'gray');
  log('   "@code-review check my component"', 'gray');
  console.log();
  
  if (config.figma.enabled) {
    log('2️⃣  Use with Figma designs:', 'yellow');
    log('   "@frontend convert this Figma design to Angular"', 'gray');
    log('   Then attach your Figma MCP data or provide the file URL', 'gray');
    console.log();
  }
  
  log('3️⃣  Documentation:', 'yellow');
  log('   Agent docs: .angular-ai-agents/agents/', 'gray');
  log('   Figma setup: node_modules/angular-ai-agents/docs/FIGMA_SETUP.md', 'gray');
  console.log();
  
  log('4️⃣  Re-run setup anytime:', 'yellow');
  log('   npm run setup', 'gray');
  console.log();
  
  log('═══════════════════════════════════════════════════════', 'cyan');
  log('   🥷 Happy coding with Angular Ninja! Let\'s build! 🚀   ', 'bright');
  log('═══════════════════════════════════════════════════════', 'cyan');
  console.log();
  
  rl.close();
}

// Run setup
setup().catch(error => {
  console.error('Setup failed:', error);
  process.exit(1);
});
