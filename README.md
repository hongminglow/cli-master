# WebApp CLI - Interactive Web Application Template Generator

A powerful, interactive CLI tool that helps you create modern web application templates with your preferred tech stack. Features multi-select options, color highlighting, and comprehensive configuration.

![CLI Demo](demo.gif)

## ✨ Features

### 🎯 Interactive Configuration Sections

- **📁 Project Configuration** - Name, description, author
- **⚛️ Framework & Language** - React, Vue, Angular, Svelte, or Vanilla JS with TypeScript/JavaScript
- **🎨 Styling & UI Libraries** - Tailwind CSS, Styled Components, CSS Modules, and popular UI frameworks
- **🛠️ Development Tools** - ESLint, Prettier, Husky, build tools
- **🚀 Additional Features** - PWA, testing, state management, database integration
- **📥 Installation Options** - Package manager choice, auto-install, Git initialization

### 🎨 Rich User Experience

- **Colorful interface** with emoji icons and syntax highlighting
- **Multi-select checkboxes** for choosing multiple options
- **Progress indicators** and loading spinners
- **Validation** for user inputs
- **Configuration summary** before installation

### 🛠️ Supported Technologies

#### Frontend Frameworks

- ⚛️ **React** (v18+)
- 🖖 **Vue.js** (v3+)
- 🅰️ **Angular** (v16+)
- ⚡ **Svelte** (v4+)
- 🌐 **Vanilla JavaScript**

#### Languages

- 📘 **TypeScript** (v5+)
- 📜 **JavaScript** (ES2020+)

#### Styling Solutions

- 🌊 **Tailwind CSS** - Utility-first CSS framework
- 💅 **Styled Components** - CSS-in-JS library
- 📦 **CSS Modules** - Scoped CSS
- 🎭 **Emotion** - Performant CSS-in-JS library
- 💄 **SCSS/Sass** - CSS preprocessor

#### UI Component Libraries

- **React**: Ant Design, Chakra UI, Mantine, Headless UI, Radix UI
- **Vue**: Quasar, Vuetify, Headless UI
- **Universal**: Headless UI, Radix UI

#### Development Tools

- 🔍 **ESLint** - Code linting
- 💅 **Prettier** - Code formatting
- 🐶 **Husky** - Git hooks
- 📝 **Commitizen** - Conventional commits
- 🔧 **Lint Staged** - Pre-commit hooks

#### Build Tools

- ⚡ **Vite** - Next generation build tool
- 📦 **Webpack** - Module bundler
- 🚀 **Parcel** - Zero-config build tool

#### Additional Features

- 🌐 **PWA** - Progressive Web App configuration
- 🧪 **Testing** - Jest/Vitest setup
- 📊 **State Management** - Redux, Zustand, Pinia, etc.
- 🔥 **Firebase** - Backend integration
- 🗄️ **Database ORM** - Prisma setup
- 📈 **Analytics** - Analytics integration
- 🌍 **i18n** - Internationalization

## 🚀 Quick Start

### Installation

```bash
# Install globally
npm install -g webapp-cli

# Or run directly with npx
npx webapp-cli
```

### Usage

```bash
# Start the interactive CLI
webapp-cli

# Or use the alternative command
create-webapp

# Run from source
npm start
```

## 🖼️ CLI Screenshots

### Main Interface

```
 __      __     _                      _____  _      _____
 \ \    / /    | |                 /\ |  __ \| |    |_   _|
  \ \  / /  ___| |__   __ _ _ __   /  \| |__) | |      | |
   \ \/ / / _ \ '_ \ / _` | '_ \ / /\ \|  ___/| |      | |
    \  / |  __/ |_) | (_| | |_) / ____ \ |    | |____ _| |_
     \/   \___|_.__/ \__,_| .__/_/    \_\_|   |______|_____|
                          | |
                          |_|

🚀 Welcome to the Web App Template Installer!

═══ 📁 Project Configuration ═══

? What is your project name? my-awesome-app
? Project description (optional): A modern web application
? Author name: Your Name

═══ ⚛️ Framework & Language ═══

? Choose your frontend framework: (Use arrow keys)
❯ ⚛️  React
  🖖 Vue.js
  🅰️  Angular
  ⚡ Svelte
  🌐 Vanilla JS

? Choose your programming language: (Use arrow keys)
❯ 📘 TypeScript
  📜 JavaScript

═══ 🎨 Styling & UI Libraries ═══

? Select styling options: (Press <space> to select, <a> to toggle all, <i> to invert selection)
❯◉ 🌊 Tailwind CSS
 ◯ 💅 Styled Components
 ◯ 📦 CSS Modules
 ◯ 🎭 Emotion
 ◯ 💄 SCSS/Sass
```

## 📁 Generated Project Structure

```
my-awesome-app/
├── 📁 src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── components/
├── 📁 public/
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 vite.config.ts
├── 📄 tailwind.config.js
├── 📄 .eslintrc.json
├── 📄 .prettierrc
├── 📄 .gitignore
└── 📄 README.md
```

## 🔧 Development

### Prerequisites

- Node.js 16+
- npm/yarn/pnpm

### Setup

```bash
# Clone the repository
git clone https://github.com/hongminglow/cli-master.git
cd webapp-cli

# Install dependencies
npm install

# Run in development
npm start

# Test the CLI
node bin/cli.js
```

### Project Structure

```
webapp-cli/
├── 📁 bin/
│   └── cli.js              # CLI entry point
├── 📁 src/
│   ├── installer.js        # Main installer logic
│   ├── 📁 utils/
│   │   ├── spinner.js      # Loading indicators
│   │   └── package-installer.js # Package installation
│   └── 📁 generators/
│       └── template-generator.js # File generation
├── 📁 templates/           # Template files
├── package.json
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Inquirer.js](https://github.com/SBoudrias/Inquirer.js/) - Interactive command line user interfaces
- [Chalk](https://github.com/chalk/chalk) - Terminal string styling
- [Ora](https://github.com/sindresorhus/ora) - Terminal spinner
- [Commander.js](https://github.com/tj/commander.js/) - Command-line interface solution
- [Figlet](https://github.com/patorjk/figlet.js) - ASCII art text generator

---

Made with ❤️ by developers, for developers. Happy coding! 🚀
