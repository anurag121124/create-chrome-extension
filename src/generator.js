const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const ora = require('ora');
const figlet = require('figlet'); // extra spice for ASCII banners
const { generateTemplateFiles } = require('./utils/template-generator');
const { installDependencies } = require('./utils/installer');
const { validateProjectName } = require('./utils/validation');

const FRAMEWORKS = [
  { name: 'React ⚛️', value: 'react' },
  { name: 'Vue.js 🟢', value: 'vue' }
];

const LANGUAGES = [
  { name: 'JavaScript 🟨', value: 'javascript' },
  { name: 'TypeScript 🔵', value: 'typescript' }
];

const EXTENSION_TYPES = [
  { name: 'Popup Extension (browser action popup) 🪟', value: 'popup' },
  { name: 'Content Script (page interaction) 🕹️', value: 'content' },
  { name: 'Background Script (service worker) 🔧', value: 'background' },
  { name: 'Full Extension (popup + content + background) 🚀', value: 'full' }
];

const COMMON_PERMISSIONS = [
  { name: 'activeTab ✅', checked: true },
  { name: 'storage 📦', checked: true },
  { name: 'tabs 📑', checked: false },
  { name: 'scripting 🪄', checked: false },
  { name: 'webNavigation 🌐', checked: false },
  { name: 'cookies 🍪', checked: false },
  { name: 'webRequest 🔎', checked: false },
  { name: 'declarativeContent 🧩', checked: false }
];

function showBanner() {
  console.log(
    chalk.cyanBright(
      figlet.textSync('Chrome Forge', { horizontalLayout: 'full' })
    )
  );
  console.log(chalk.greenBright('⚡ Welcome to Chrome Forge – let’s craft your shiny new extension! ⚡\n'));
}

async function promptForConfiguration(projectName, options) {
  const questions = [];

  if (!projectName) {
    questions.push({
      type: 'input',
      name: 'projectName',
      message: '🛠️ What shall we call your mighty Chrome extension?',
      validate: (input) => {
        if (!input.trim()) return 'Project name is required ⚠️';
        if (!validateProjectName(input)) return 'Please enter a valid package name (no weird symbols!)';
        return true;
      }
    });
  }

  questions.push({
    type: 'input',
    name: 'description',
    message: '💡 Describe your extension in one line:',
    default: 'A Chrome extension built with modern web technologies'
  });

  if (!options.framework) {
    questions.push({
      type: 'list',
      name: 'framework',
      message: '🎨 Choose your frontend weapon:',
      choices: FRAMEWORKS
    });
  }

  if (!options.language) {
    questions.push({
      type: 'list',
      name: 'language',
      message: '🧑‍💻 Which language do you prefer?',
      choices: LANGUAGES
    });
  }

  if (!options.template) {
    questions.push({
      type: 'list',
      name: 'extensionType',
      message: '🪄 What type of magical extension do you want?',
      choices: EXTENSION_TYPES
    });
  }

  questions.push({
    type: 'checkbox',
    name: 'permissions',
    message: '🔑 Select the powers (permissions) your extension will have:',
    choices: COMMON_PERMISSIONS
  });

  questions.push({
    type: 'input',
    name: 'author',
    message: '👤 Who is the genius author?',
    default: 'Your Name'
  });

  const answers = await inquirer.prompt(questions);

  return {
    projectName: projectName || answers.projectName,
    description: answers.description,
    framework: options.framework || answers.framework,
    language: options.language || answers.language,
    extensionType: options.template || answers.extensionType,
    permissions: answers.permissions,
    author: answers.author,
    skipInstall: options.skipInstall || false
  };
}

async function createExtension(projectName, options = {}) {
  showBanner();

  const config = await promptForConfiguration(projectName, options);
  
  const projectPath = path.resolve(process.cwd(), config.projectName);

  if (await fs.pathExists(projectPath)) {
    const { overwrite } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'overwrite',
        message: chalk.redBright(`⚠️ Directory "${config.projectName}" already exists. Overwrite it?`),
        default: false
      }
    ]);

    if (!overwrite) {
      console.log(chalk.yellow('🚫 Operation cancelled. Nothing was harmed.'));
      return;
    }

    await fs.remove(projectPath);
    console.log(chalk.yellow('🧹 Old project wiped out. Fresh start ahead!'));
  }

  const spinner = ora('🔧 Crafting your Chrome extension...').start();

  try {
    await fs.ensureDir(projectPath);
    await generateTemplateFiles(projectPath, config);
    
    spinner.succeed('✨ Boom! Extension files are ready.');

    if (!config.skipInstall) {
      const depSpinner = ora('📦 Summoning dependencies...').start();
      await installDependencies(projectPath, config);
      depSpinner.succeed('✅ All dependencies installed! Your extension is battle-ready.');
    } else {
      console.log(chalk.yellow('⚠️ Skipped dependency installation. Run `npm install` when you’re ready.'));
    }

    console.log(chalk.greenBright(`🎉 Success! Your extension "${config.projectName}" is ready to rock!`));
    console.log(chalk.blueBright(`👉 cd ${config.projectName} && npm run dev`));

  } catch (error) {
    spinner.fail('💥 Oops! Something went wrong while building your extension.');
    throw error;
  }
}

module.exports = { createExtension };
