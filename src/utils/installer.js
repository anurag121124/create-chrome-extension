const { spawn } = require('child_process');
const ora = require('ora');
const chalk = require('chalk');

async function installDependencies(projectPath, config) {
  const spinner = ora('Installing dependencies...').start();
  
  return new Promise((resolve, reject) => {
    const npm = spawn('npm', ['install'], {
      cwd: projectPath,
      stdio: 'pipe'
    });

    npm.on('close', (code) => {
      if (code === 0) {
        spinner.succeed('Dependencies installed successfully');
        resolve();
      } else {
        spinner.fail('Failed to install dependencies');
        reject(new Error(`npm install exited with code ${code}`));
      }
    });

    npm.on('error', (error) => {
      spinner.fail('Failed to install dependencies');
      reject(error);
    });
  });
}

module.exports = { installDependencies };