#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const { createExtension } = require('../src/generator');
const { validateProjectName } = require('../src/utils/validation');
const packageJson = require('../package.json');

program
  .name('create-chrome-extension')
  .description('Generate Chrome extension boilerplate with modern frameworks')
  .version(packageJson.version)
  .argument('[project-name]', 'Name of the Chrome extension project')
  .option('-f, --framework <framework>', 'Frontend framework (react, vue)')
  .option('-l, --language <language>', 'Programming language (javascript, typescript)')
  .option('-t, --template <template>', 'Extension template (popup, content, background, full)')
  .option('--skip-install', 'Skip npm install')
  .action(async (projectName, options) => {
    try {
      console.log(chalk.blue.bold(`\n🚀 Create Chrome Extension v${packageJson.version}\n`));
      
      if (projectName && !validateProjectName(projectName)) {
        console.error(chalk.red('❌ Invalid project name. Please use a valid npm package name.'));
        process.exit(1);
      }

      await createExtension(projectName, options);
      
      console.log(chalk.green('\n✅ Chrome extension created successfully!'));
      console.log(chalk.yellow('\n📖 Next steps:'));
      console.log(chalk.dim('  1. cd into your project directory'));
      console.log(chalk.dim('  2. Run npm run dev to start development'));
      console.log(chalk.dim('  3. Load the extension in Chrome developer mode'));
      
    } catch (error) {
      console.error(chalk.red('❌ Error creating extension:'), error.message);
      process.exit(1);
    }
  });

program.parse();