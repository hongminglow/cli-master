// Example: How to add Nuxt.js support to the CLI

// 1. Add to framework choices in src/installer.js
{
  type: 'list',
  name: 'framework',
  message: 'Choose your frontend framework:',
  choices: [
    { name: chalk.green('⚛️  React'), value: 'react' },
    { name: chalk.green('🖖 Vue.js'), value: 'vue' },
    { name: chalk.green('🅰️  Angular'), value: 'angular' },
    { name: chalk.green('⚡ Svelte'), value: 'svelte' },
    { name: chalk.green('🌐 Vanilla JS'), value: 'vanilla' },
    { name: chalk.green('🚀 Nuxt.js'), value: 'nuxt' }  // Add this line
  ]
}

// 2. Add dependencies in src/generators/template-generator.js
switch (config.framework) {
  case 'react':
    dependencies.react = '^18.2.0';
    dependencies['react-dom'] = '^18.2.0';
    break;
  case 'vue':
    dependencies.vue = '^3.3.0';
    break;
  case 'nuxt':  // Add this case
    dependencies.nuxt = '^3.8.0';
    if (config.language === 'typescript') {
      devDependencies['@nuxt/typescript-build'] = '^3.0.0';
    }
    break;
}

// 3. Add file generation logic
async function generateNuxtFiles(srcPath, config) {
  // Generate nuxt.config.ts
  const nuxtConfig = `export default defineNuxtConfig({
  devtools: { enabled: true },
  css: [${config.styling.includes('tailwind') ? "'~/assets/css/main.css'" : ''}],
  modules: [
    ${config.styling.includes('tailwind') ? "'@nuxtjs/tailwindcss'" : ''}
  ]
})
`;
  
  await fs.writeFile(path.join(srcPath, 'nuxt.config.ts'), nuxtConfig);
  
  // Generate app.vue
  const appVue = `<template>
  <div>
    <NuxtWelcome />
  </div>
</template>
`;
  
  await fs.writeFile(path.join(srcPath, 'app.vue'), appVue);
}

// 4. Update generateSourceFiles function
async function generateSourceFiles(projectPath, config) {
  const srcPath = path.join(projectPath, config.framework === 'nuxt' ? '.' : 'src');
  await fs.ensureDir(srcPath);
  
  switch(config.framework) {
    case 'react':
      await generateReactFiles(srcPath, config);
      break;
    case 'vue':
      await generateVueFiles(srcPath, config);
      break;
    case 'nuxt':
      await generateNuxtFiles(projectPath, config);  // Note: projectPath, not srcPath
      break;
    default:
      await generateVanillaFiles(srcPath, config);
  }
}

// This pattern can be extended for any framework:
// - Next.js (React-based)
// - SvelteKit (Svelte-based) 
// - Astro (Multi-framework)
// - Solid.js (React-like)
// - Qwik (Modern framework)