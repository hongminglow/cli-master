#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const figlet = require('figlet');
const { createApp } = require('../src/installer');

console.log(
  chalk.cyan(
    figlet.textSync('WebApp CLI', { horizontalLayout: 'full' })
  )
);

console.log(chalk.green('\n🚀 Welcome to the Web App Template Installer!\n'));

program
  .version('1.0.0')
  .description('An interactive CLI to create web app templates with various tech stacks')
  .option('-n, --name <name>', 'project name')
  .option('-d, --directory <directory>', 'target directory')
  .action((options) => {
    createApp(options);
  });

program.parse(process.argv);