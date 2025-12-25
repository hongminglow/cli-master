const inquirer = require('inquirer');
const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const { spinner } = require('./utils/spinner');
const { generateTemplate } = require('./generators/template-generator');
const { installDependencies } = require('./utils/package-installer');

async function createApp(options = {}) {
  try {
    console.log(chalk.blue('📋 Let\'s configure your new web app!\n'));

    // Section 1: Project Configuration
    console.log(chalk.yellow('═══ 📁 Project Configuration ═══\n'));
    const projectConfig = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'What is your project name?',
        default: options.name || 'my-web-app',
        validate: (input) => {
          if (input.length < 1) {
            return 'Project name cannot be empty';
          }
          if (!/^[a-z0-9-_]+$/i.test(input)) {
            return 'Project name can only contain letters, numbers, dashes, and underscores';
          }
          return true;
        }
      },
      {
        type: 'input',
        name: 'projectDescription',
        message: 'Project description (optional):',
        default: 'A modern web application'
      },
      {
        type: 'input',
        name: 'author',
        message: 'Author name:',
        default: 'Your Name'
      }
    ]);

    // Section 2: Framework Selection
    console.log(chalk.yellow('\n═══ ⚛️  Framework & Language ═══\n'));
    const frameworkConfig = await inquirer.prompt([
      {
        type: 'list',
        name: 'framework',
        message: 'Choose your frontend framework:',
        choices: [
          { name: chalk.green('⚛️  React'), value: 'react' },
          { name: chalk.green('🖖 Vue.js'), value: 'vue' },
          { name: chalk.green('🅰️  Angular'), value: 'angular' },
          { name: chalk.green('⚡ Svelte'), value: 'svelte' },
          { name: chalk.green('🌐 Vanilla JS'), value: 'vanilla' }
        ]
      },
      {
        type: 'list',
        name: 'language',
        message: 'Choose your programming language:',
        choices: [
          { name: chalk.blue('📘 TypeScript'), value: 'typescript' },
          { name: chalk.yellow('📜 JavaScript'), value: 'javascript' }
        ]
      }
    ]);

    // Section 3: Styling & UI
    console.log(chalk.yellow('\n═══ 🎨 Styling & UI Libraries ═══\n'));
    const stylingConfig = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'styling',
        message: 'Select styling options:',
        choices: [
          { name: chalk.cyan('🌊 Tailwind CSS'), value: 'tailwind' },
          { name: chalk.magenta('💅 Styled Components'), value: 'styled-components' },
          { name: chalk.blue('📦 CSS Modules'), value: 'css-modules' },
          { name: chalk.green('🎭 Emotion'), value: 'emotion' },
          { name: chalk.red('💄 SCSS/Sass'), value: 'scss' }
        ]
      },
      {
        type: 'checkbox',
        name: 'uiLibraries',
        message: 'Select UI component libraries:',
        choices: (answers) => {
          const baseChoices = [
            { name: chalk.blue('🧩 Headless UI'), value: 'headless-ui' },
            { name: chalk.magenta('🏗️  Radix UI'), value: 'radix-ui' }
          ];
          
          if (frameworkConfig.framework === 'react') {
            return [
              ...baseChoices,
              { name: chalk.blue('🐜 Ant Design'), value: 'antd' },
              { name: chalk.green('⚡ Chakra UI'), value: 'chakra-ui' },
              { name: chalk.blue('🎯 Mantine'), value: 'mantine' }
            ];
          } else if (frameworkConfig.framework === 'vue') {
            return [
              ...baseChoices,
              { name: chalk.green('🌟 Quasar'), value: 'quasar' },
              { name: chalk.blue('🎨 Vuetify'), value: 'vuetify' }
            ];
          }
          
          return baseChoices;
        }
      }
    ]);

    // Section 4: Development Tools
    console.log(chalk.yellow('\n═══ 🛠️  Development Tools ═══\n'));
    const devToolsConfig = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'devTools',
        message: 'Select development tools:',
        choices: [
          { name: chalk.red('🔍 ESLint'), value: 'eslint', checked: true },
          { name: chalk.blue('💅 Prettier'), value: 'prettier', checked: true },
          { name: chalk.green('🐶 Husky (Git Hooks)'), value: 'husky' },
          { name: chalk.yellow('📝 Commitizen'), value: 'commitizen' },
          { name: chalk.magenta('🔧 Lint Staged'), value: 'lint-staged' }
        ]
      },
      {
        type: 'list',
        name: 'bundler',
        message: 'Choose your build tool:',
        choices: [
          { name: chalk.magenta('⚡ Vite'), value: 'vite' },
          { name: chalk.blue('📦 Webpack'), value: 'webpack' },
          { name: chalk.green('🚀 Parcel'), value: 'parcel' }
        ],
        default: 'vite'
      }
    ]);

    // Section 5: Additional Features
    console.log(chalk.yellow('\n═══ 🚀 Additional Features ═══\n'));
    const featuresConfig = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'features',
        message: 'Select additional features:',
        choices: [
          { name: chalk.green('🌐 PWA (Progressive Web App)'), value: 'pwa' },
          { name: chalk.blue('🧪 Testing Setup (Jest/Vitest)'), value: 'testing' },
          { name: chalk.yellow('📊 State Management'), value: 'state-management' },
          { name: chalk.red('🔥 Firebase Integration'), value: 'firebase' },
          { name: chalk.magenta('🗄️  Database ORM (Prisma)'), value: 'prisma' },
          { name: chalk.cyan('📈 Analytics'), value: 'analytics' },
          { name: chalk.green('🌍 Internationalization (i18n)'), value: 'i18n' }
        ]
      },
      {
        type: 'list',
        name: 'stateManagement',
        message: 'Choose state management solution:',
        when: (answers) => answers.features.includes('state-management'),
        choices: (answers) => {
          if (frameworkConfig.framework === 'react') {
            return [
              { name: chalk.magenta('🐻 Zustand'), value: 'zustand' },
              { name: chalk.red('🔄 Redux Toolkit'), value: 'redux-toolkit' },
              { name: chalk.blue('⚛️  Jotai'), value: 'jotai' },
              { name: chalk.green('🎯 Valtio'), value: 'valtio' }
            ];
          } else if (frameworkConfig.framework === 'vue') {
            return [
              { name: chalk.green('🍍 Pinia'), value: 'pinia' },
              { name: chalk.blue('🗄️  Vuex'), value: 'vuex' }
            ];
          }
          return [{ name: 'Custom State Management', value: 'custom' }];
        }
      }
    ]);

    // Section 6: Installation Options
    console.log(chalk.yellow('\n═══ 📥 Installation Options ═══\n'));
    const installConfig = await inquirer.prompt([
      {
        type: 'list',
        name: 'packageManager',
        message: 'Choose package manager:',
        choices: [
          { name: chalk.red('📦 npm'), value: 'npm' },
          { name: chalk.blue('🧶 yarn'), value: 'yarn' },
          { name: chalk.yellow('⚡ pnpm'), value: 'pnpm' }
        ],
        default: 'npm'
      },
      {
        type: 'confirm',
        name: 'installDeps',
        message: 'Install dependencies now?',
        default: true
      },
      {
        type: 'confirm',
        name: 'initGit',
        message: 'Initialize Git repository?',
        default: true
      }
    ]);

    // Combine all configurations
    const config = {
      ...projectConfig,
      ...frameworkConfig,
      ...stylingConfig,
      ...devToolsConfig,
      ...featuresConfig,
      ...installConfig
    };

    // Display configuration summary
    console.log(chalk.yellow('\n═══ 📋 Configuration Summary ═══\n'));
    console.log(chalk.green(`📁 Project: ${config.projectName}`));
    console.log(chalk.green(`⚛️  Framework: ${config.framework}`));
    console.log(chalk.green(`📘 Language: ${config.language}`));
    console.log(chalk.green(`🎨 Styling: ${config.styling.join(', ') || 'None'}`));
    console.log(chalk.green(`🧩 UI Libraries: ${config.uiLibraries.join(', ') || 'None'}`));
    console.log(chalk.green(`🛠️  Dev Tools: ${config.devTools.join(', ') || 'None'}`));
    console.log(chalk.green(`🚀 Features: ${config.features.join(', ') || 'None'}`));
    console.log(chalk.green(`📦 Package Manager: ${config.packageManager}\n`));

    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Proceed with this configuration?',
        default: true
      }
    ]);

    if (!confirm) {
      console.log(chalk.yellow('👋 Installation cancelled. Run the CLI again to start over.'));
      return;
    }

    // Create project
    const spin = spinner('Creating project structure...');
    
    try {
      await generateTemplate(config);
      spin.succeed(chalk.green('✅ Project structure created successfully!'));

      if (config.installDeps) {
        await installDependencies(config);
      }

      console.log(chalk.green(`\n🎉 Your project "${config.projectName}" has been created successfully!\n`));
      console.log(chalk.cyan('Next steps:'));
      console.log(chalk.white(`  cd ${config.projectName}`));
      
      if (!config.installDeps) {
        console.log(chalk.white(`  ${config.packageManager} install`));
      }
      
      console.log(chalk.white(`  ${config.packageManager} ${config.packageManager === 'npm' ? 'run ' : ''}dev`));
      console.log(chalk.green('\nHappy coding! 🚀\n'));

    } catch (error) {
      spin.fail(chalk.red('❌ Failed to create project'));
      console.error(chalk.red('Error:', error.message));
      process.exit(1);
    }

  } catch (error) {
    console.error(chalk.red('An unexpected error occurred:', error.message));
    process.exit(1);
  }
}

module.exports = { createApp };