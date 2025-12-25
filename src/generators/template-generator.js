const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

async function generateTemplate(config) {
  const projectPath = `./${config.projectName}`;
  
  // Create project directory
  await fs.ensureDir(projectPath);
  
  // Generate package.json
  await generatePackageJson(projectPath, config);
  
  // Generate configuration files
  await generateConfigFiles(projectPath, config);
  
  // Generate source files
  await generateSourceFiles(projectPath, config);
  
  // Generate additional files
  await generateAdditionalFiles(projectPath, config);
  
  // Initialize Git if requested
  if (config.initGit) {
    await generateGitFiles(projectPath, config);
  }
}

async function generatePackageJson(projectPath, config) {
  const dependencies = {};
  const devDependencies = {};
  const scripts = {};
  
  // Base scripts
  scripts.dev = config.bundler === 'vite' ? 'vite' : 'webpack serve';
  scripts.build = config.bundler === 'vite' ? 'vite build' : 'webpack --mode production';
  scripts.preview = config.bundler === 'vite' ? 'vite preview' : 'serve -s dist';
  
  // Framework dependencies
  switch (config.framework) {
    case 'react':
      dependencies.react = '^18.2.0';
      dependencies['react-dom'] = '^18.2.0';
      if (config.language === 'typescript') {
        devDependencies['@types/react'] = '^18.2.0';
        devDependencies['@types/react-dom'] = '^18.2.0';
      }
      break;
    case 'vue':
      dependencies.vue = '^3.3.0';
      if (config.language === 'typescript') {
        devDependencies['@vitejs/plugin-vue'] = '^4.0.0';
      }
      break;
    case 'svelte':
      devDependencies.svelte = '^4.0.0';
      break;
  }
  
  // TypeScript
  if (config.language === 'typescript') {
    devDependencies.typescript = '^5.0.0';
  }
  
  // Styling dependencies
  config.styling.forEach(style => {
    switch (style) {
      case 'tailwind':
        devDependencies.tailwindcss = '^3.3.0';
        devDependencies.autoprefixer = '^10.4.0';
        devDependencies.postcss = '^8.4.0';
        break;
      case 'styled-components':
        dependencies['styled-components'] = '^6.0.0';
        break;
      case 'emotion':
        dependencies['@emotion/react'] = '^11.11.0';
        dependencies['@emotion/styled'] = '^11.11.0';
        break;
      case 'scss':
        devDependencies.sass = '^1.60.0';
        break;
    }
  });
  
  // UI Libraries
  config.uiLibraries.forEach(lib => {
    switch (lib) {
      case 'antd':
        dependencies.antd = '^5.0.0';
        break;
      case 'chakra-ui':
        dependencies['@chakra-ui/react'] = '^2.8.0';
        dependencies['@emotion/react'] = '^11.11.0';
        dependencies['@emotion/styled'] = '^11.11.0';
        dependencies['framer-motion'] = '^10.16.0';
        break;
      case 'mantine':
        dependencies['@mantine/core'] = '^7.0.0';
        dependencies['@mantine/hooks'] = '^7.0.0';
        break;
      case 'headless-ui':
        if (config.framework === 'react') {
          dependencies['@headlessui/react'] = '^1.7.0';
        } else if (config.framework === 'vue') {
          dependencies['@headlessui/vue'] = '^1.7.0';
        }
        break;
    }
  });
  
  // Dev tools
  config.devTools.forEach(tool => {
    switch (tool) {
      case 'eslint':
        devDependencies.eslint = '^8.50.0';
        scripts.lint = 'eslint src --ext .js,.jsx,.ts,.tsx';
        scripts['lint:fix'] = 'eslint src --ext .js,.jsx,.ts,.tsx --fix';
        break;
      case 'prettier':
        devDependencies.prettier = '^3.0.0';
        scripts.format = 'prettier --write src/**/*.{js,jsx,ts,tsx,css,md}';
        break;
      case 'husky':
        devDependencies.husky = '^8.0.0';
        break;
    }
  });
  
  // Build tool dependencies
  if (config.bundler === 'vite') {
    devDependencies.vite = '^4.4.0';
  } else if (config.bundler === 'webpack') {
    devDependencies.webpack = '^5.88.0';
    devDependencies['webpack-cli'] = '^5.1.0';
    devDependencies['webpack-dev-server'] = '^4.15.0';
  }
  
  // Features
  config.features.forEach(feature => {
    switch (feature) {
      case 'testing':
        if (config.bundler === 'vite') {
          devDependencies.vitest = '^0.34.0';
        } else {
          devDependencies.jest = '^29.7.0';
        }
        scripts.test = config.bundler === 'vite' ? 'vitest' : 'jest';
        break;
      case 'pwa':
        devDependencies['vite-plugin-pwa'] = '^0.16.0';
        break;
    }
  });
  
  const packageJson = {
    name: config.projectName,
    version: '0.1.0',
    description: config.projectDescription,
    author: config.author,
    private: true,
    scripts,
    dependencies,
    devDependencies
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
}

async function generateConfigFiles(projectPath, config) {
  // TypeScript config
  if (config.language === 'typescript') {
    const tsConfig = {
      compilerOptions: {
        target: 'ES2020',
        useDefineForClassFields: true,
        lib: ['ES2020', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
        jsx: config.framework === 'react' ? 'react-jsx' : 'preserve',
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true
      },
      include: ['src'],
      references: [{ path: './tsconfig.node.json' }]
    };
    
    await fs.writeJson(path.join(projectPath, 'tsconfig.json'), tsConfig, { spaces: 2 });
  }
  
  // Vite config
  if (config.bundler === 'vite') {
    let viteConfig = `import { defineConfig } from 'vite'\n`;
    
    if (config.framework === 'react') {
      viteConfig += `import react from '@vitejs/plugin-react'\n`;
    } else if (config.framework === 'vue') {
      viteConfig += `import vue from '@vitejs/plugin-vue'\n`;
    }
    
    viteConfig += `\nexport default defineConfig({\n`;
    viteConfig += `  plugins: [`;
    
    if (config.framework === 'react') {
      viteConfig += `react()`;
    } else if (config.framework === 'vue') {
      viteConfig += `vue()`;
    }
    
    viteConfig += `],\n`;
    viteConfig += `  server: {\n    port: 3000,\n    open: true\n  }\n`;
    viteConfig += `})\n`;
    
    const filename = config.language === 'typescript' ? 'vite.config.ts' : 'vite.config.js';
    await fs.writeFile(path.join(projectPath, filename), viteConfig);
  }
  
  // Tailwind config
  if (config.styling.includes('tailwind')) {
    const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;
    
    await fs.writeFile(path.join(projectPath, 'tailwind.config.js'), tailwindConfig);
    
    const postcssConfig = `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;
    
    await fs.writeFile(path.join(projectPath, 'postcss.config.js'), postcssConfig);
  }
  
  // ESLint config
  if (config.devTools.includes('eslint')) {
    const eslintConfig = {
      env: {
        browser: true,
        es2020: true
      },
      extends: [
        'eslint:recommended',
        ...(config.language === 'typescript' ? ['@typescript-eslint/recommended'] : []),
        ...(config.framework === 'react' ? ['plugin:react-hooks/recommended'] : [])
      ],
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
      },
      rules: {
        'no-unused-vars': 'warn',
        'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
      }
    };
    
    await fs.writeJson(path.join(projectPath, '.eslintrc.json'), eslintConfig, { spaces: 2 });
  }
  
  // Prettier config
  if (config.devTools.includes('prettier')) {
    const prettierConfig = {
      semi: true,
      trailingComma: 'es5',
      singleQuote: true,
      printWidth: 80,
      tabWidth: 2
    };
    
    await fs.writeJson(path.join(projectPath, '.prettierrc'), prettierConfig, { spaces: 2 });
  }
}

async function generateSourceFiles(projectPath, config) {
  const srcPath = path.join(projectPath, 'src');
  await fs.ensureDir(srcPath);
  
  // Generate main entry files based on framework
  if (config.framework === 'react') {
    await generateReactFiles(srcPath, config);
  } else if (config.framework === 'vue') {
    await generateVueFiles(srcPath, config);
  } else {
    await generateVanillaFiles(srcPath, config);
  }
  
  // Generate styles
  await generateStyleFiles(srcPath, config);
}

async function generateReactFiles(srcPath, config) {
  const ext = config.language === 'typescript' ? 'tsx' : 'jsx';
  
  // App component
  const appComponent = `${config.styling.includes('tailwind') ? 'import \'./App.css\'\n' : ''}
function App() {
  return (
    <div className="${config.styling.includes('tailwind') ? 'min-h-screen bg-gray-100 flex items-center justify-center' : 'App'}">
      <div className="${config.styling.includes('tailwind') ? 'text-center' : ''}">
        <h1 className="${config.styling.includes('tailwind') ? 'text-4xl font-bold text-gray-900 mb-4' : ''}">
          Welcome to ${config.projectName}
        </h1>
        <p className="${config.styling.includes('tailwind') ? 'text-lg text-gray-600' : ''}">
          Your ${config.framework} app with ${config.language} is ready!
        </p>
      </div>
    </div>
  )
}

export default App
`;
  
  await fs.writeFile(path.join(srcPath, `App.${ext}`), appComponent);
  
  // Main entry file
  const mainFile = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.${ext}'
${config.styling.includes('tailwind') ? "import './index.css'" : "import './index.css'"}

ReactDOM.createRoot(document.getElementById('root')${config.language === 'typescript' ? '!' : ''}).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`;
  
  const mainExt = config.language === 'typescript' ? 'tsx' : 'jsx';
  await fs.writeFile(path.join(srcPath, `main.${mainExt}`), mainFile);
}

async function generateVueFiles(srcPath, config) {
  // App.vue
  const appComponent = `<template>
  <div ${config.styling.includes('tailwind') ? 'class="min-h-screen bg-gray-100 flex items-center justify-center"' : 'id="app"'}>
    <div ${config.styling.includes('tailwind') ? 'class="text-center"' : ''}>
      <h1 ${config.styling.includes('tailwind') ? 'class="text-4xl font-bold text-gray-900 mb-4"' : ''}>
        Welcome to ${config.projectName}
      </h1>
      <p ${config.styling.includes('tailwind') ? 'class="text-lg text-gray-600"' : ''}>
        Your ${config.framework} app with ${config.language} is ready!
      </p>
    </div>
  </div>
</template>

<script${config.language === 'typescript' ? ' lang="ts"' : ''}>
export default {
  name: 'App'
}
</script>

<style>
${!config.styling.includes('tailwind') ? `#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}` : ''}
</style>
`;
  
  await fs.writeFile(path.join(srcPath, 'App.vue'), appComponent);
  
  // main.js/ts
  const mainFile = `import { createApp } from 'vue'
${config.styling.includes('tailwind') ? "import './index.css'" : "import './style.css'"}
import App from './App.vue'

createApp(App).mount('#app')
`;
  
  const mainExt = config.language === 'typescript' ? 'ts' : 'js';
  await fs.writeFile(path.join(srcPath, `main.${mainExt}`), mainFile);
}

async function generateVanillaFiles(srcPath, config) {
  const ext = config.language === 'typescript' ? 'ts' : 'js';
  
  const mainFile = `${config.styling.includes('tailwind') ? "import './index.css'" : "import './style.css'"}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = \`
  <div${config.styling.includes('tailwind') ? ' class="min-h-screen bg-gray-100 flex items-center justify-center"' : ''}>
    <div${config.styling.includes('tailwind') ? ' class="text-center"' : ''}>
      <h1${config.styling.includes('tailwind') ? ' class="text-4xl font-bold text-gray-900 mb-4"' : ''}>
        Welcome to ${config.projectName}
      </h1>
      <p${config.styling.includes('tailwind') ? ' class="text-lg text-gray-600"' : ''}>
        Your ${config.framework} app with ${config.language} is ready!
      </p>
    </div>
  </div>
\`
`;
  
  await fs.writeFile(path.join(srcPath, `main.${ext}`), mainFile);
}

async function generateStyleFiles(srcPath, config) {
  if (config.styling.includes('tailwind')) {
    const tailwindCss = `@tailwind base;
@tailwind components;
@tailwind utilities;
`;
    await fs.writeFile(path.join(srcPath, 'index.css'), tailwindCss);
  } else {
    const basicCss = `:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
}

#app {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}
`;
    
    const filename = config.framework === 'vue' ? 'style.css' : 'index.css';
    await fs.writeFile(path.join(srcPath, filename), basicCss);
  }
  
  if (config.framework === 'react') {
    const appCss = `.App {
  text-align: center;
}

.App-header {
  background-color: #282c34;
  padding: 20px;
  color: white;
}
`;
    await fs.writeFile(path.join(srcPath, 'App.css'), appCss);
  }
}

async function generateAdditionalFiles(projectPath, config) {
  // Generate index.html
  const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${config.projectName}</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.${config.language === 'typescript' ? (config.framework === 'react' ? 'tsx' : 'ts') : (config.framework === 'react' ? 'jsx' : 'js')}"></script>
  </body>
</html>
`;
  
  await fs.writeFile(path.join(projectPath, 'index.html'), indexHtml);
  
  // Generate README.md
  const readme = `# ${config.projectName}

${config.projectDescription}

## Tech Stack

- **Framework**: ${config.framework}
- **Language**: ${config.language}
- **Styling**: ${config.styling.join(', ') || 'None'}
- **UI Libraries**: ${config.uiLibraries.join(', ') || 'None'}
- **Build Tool**: ${config.bundler}

## Features

${config.features.map(feature => `- ${feature}`).join('\n') || 'None'}

## Getting Started

1. Install dependencies:
   \`\`\`bash
   ${config.packageManager} install
   \`\`\`

2. Start development server:
   \`\`\`bash
   ${config.packageManager} ${config.packageManager === 'npm' ? 'run ' : ''}dev
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- \`${config.packageManager} ${config.packageManager === 'npm' ? 'run ' : ''}dev\` - Start development server
- \`${config.packageManager} ${config.packageManager === 'npm' ? 'run ' : ''}build\` - Build for production
- \`${config.packageManager} ${config.packageManager === 'npm' ? 'run ' : ''}preview\` - Preview production build

## Author

${config.author}
`;
  
  await fs.writeFile(path.join(projectPath, 'README.md'), readme);
  
  // Generate .gitignore
  const gitignore = `# Dependencies
node_modules/
/.pnp
.pnp.js

# Production builds
/dist
/build

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Temporary files
*.tmp
*.temp
`;
  
  await fs.writeFile(path.join(projectPath, '.gitignore'), gitignore);
}

async function generateGitFiles(projectPath, config) {
  const { spawn } = require('child_process');
  
  return new Promise((resolve, reject) => {
    const gitProcess = spawn('git', ['init'], {
      cwd: projectPath,
      stdio: 'pipe'
    });
    
    gitProcess.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Git init failed with exit code ${code}`));
      }
    });
    
    gitProcess.on('error', (error) => {
      reject(error);
    });
  });
}

module.exports = { generateTemplate };