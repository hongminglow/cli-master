const { spawn } = require('child_process');
const chalk = require('chalk');
const { spinner } = require('./spinner');

async function installDependencies(config) {
  const { packageManager, projectName } = config;
  
  return new Promise((resolve, reject) => {
    const spin = spinner(`Installing dependencies with ${packageManager}...`);
    
    const installCommand = packageManager === 'yarn' ? 'yarn' : packageManager;
    const installArgs = packageManager === 'yarn' ? ['install'] : ['install'];
    
    const installProcess = spawn(installCommand, installArgs, {
      cwd: `./${projectName}`,
      stdio: 'pipe'
    });
    
    let output = '';
    let errorOutput = '';
    
    installProcess.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    installProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });
    
    installProcess.on('close', (code) => {
      if (code === 0) {
        spin.succeed(chalk.green('✅ Dependencies installed successfully!'));
        resolve();
      } else {
        spin.fail(chalk.red('❌ Failed to install dependencies'));
        console.error(chalk.red('Error output:', errorOutput));
        reject(new Error(`Installation failed with exit code ${code}`));
      }
    });
    
    installProcess.on('error', (error) => {
      spin.fail(chalk.red('❌ Failed to start installation process'));
      reject(error);
    });
  });
}

function getPackageManager(packageManager) {
  const managers = {
    npm: {
      install: 'npm install',
      run: 'npm run',
      dev: 'npm run dev'
    },
    yarn: {
      install: 'yarn',
      run: 'yarn',
      dev: 'yarn dev'
    },
    pnpm: {
      install: 'pnpm install',
      run: 'pnpm',
      dev: 'pnpm dev'
    }
  };
  
  return managers[packageManager] || managers.npm;
}

module.exports = { installDependencies, getPackageManager };