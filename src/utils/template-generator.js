const fs = require('fs-extra');
const path = require('path');
const Mustache = require('mustache');

async function generateTemplateFiles(projectPath, config) {
  const templateDir = path.join(__dirname, '..', 'templates', config.framework, config.language);
  const commonTemplateDir = path.join(__dirname, '..', 'templates', 'common');
  
  // Copy framework-specific templates
  await copyTemplateDirectory(templateDir, projectPath, config);
  
  // Copy common templates
  await copyTemplateDirectory(commonTemplateDir, projectPath, config);
  
  // Generate manifest.json
  await generateManifest(projectPath, config);
  
  // Generate package.json
  await generatePackageJson(projectPath, config);
  
  // Generate README.md
  await generateReadme(projectPath, config);
}

async function copyTemplateDirectory(templateDir, targetDir, config) {
  if (!(await fs.pathExists(templateDir))) {
    return;
  }

  const files = await fs.readdir(templateDir, { withFileTypes: true });
  
  for (const file of files) {
    const srcPath = path.join(templateDir, file.name);
    const destPath = path.join(targetDir, file.name);
    
    if (file.isDirectory()) {
      await fs.ensureDir(destPath);
      await copyTemplateDirectory(srcPath, destPath, config);
    } else {
      const content = await fs.readFile(srcPath, 'utf-8');
      const rendered = Mustache.render(content, config);
      await fs.writeFile(destPath, rendered);
    }
  }
}

async function generateManifest(projectPath, config) {
  const manifest = {
    manifest_version: 3,
    name: config.projectName,
    description: config.description,
    version: "1.0.0",
    author: config.author
  };

  // Add permissions
  if (config.permissions.length > 0) {
    manifest.permissions = config.permissions;
  }

  // Configure based on extension type
  switch (config.extensionType) {
    case 'popup':
      manifest.action = {
        default_popup: "popup.html",
        default_title: config.projectName
      };
      break;
    
    case 'content':
      manifest.content_scripts = [
        {
          matches: ["<all_urls>"],
          js: ["content.js"]
        }
      ];
      break;
    
    case 'background':
      manifest.background = {
        service_worker: "background.js"
      };
      break;
    
    case 'full':
      manifest.action = {
        default_popup: "popup.html",
        default_title: config.projectName
      };
      manifest.content_scripts = [
        {
          matches: ["<all_urls>"],
          js: ["content.js"]
        }
      ];
      manifest.background = {
        service_worker: "background.js"
      };
      break;
  }

  await fs.writeFile(
    path.join(projectPath, 'public', 'manifest.json'),
    JSON.stringify(manifest, null, 2)
  );
}

async function generatePackageJson(projectPath, config) {
  const dependencies = {};
  const devDependencies = {};
  const scripts = {};

  // Framework-specific dependencies
  if (config.framework === 'react') {
    dependencies.react = '^18.2.0';
    dependencies['react-dom'] = '^18.2.0';
    
    if (config.language === 'typescript') {
      devDependencies['@types/react'] = '^18.2.0';
      devDependencies['@types/react-dom'] = '^18.2.0';
      devDependencies['@types/chrome'] = '^0.0.246';
    }
  } else if (config.framework === 'vue') {
    dependencies.vue = '^3.3.0';
    
    if (config.language === 'typescript') {
      devDependencies['@types/chrome'] = '^0.0.246';
    }
  }

  // Build tool dependencies
  if (config.framework === 'react') {
    devDependencies.vite = '^4.4.0';
    devDependencies['@vitejs/plugin-react'] = '^4.0.0';
    scripts.dev = 'vite';
    scripts.build = 'vite build';
  } else if (config.framework === 'vue') {
    devDependencies.vite = '^4.4.0';
    devDependencies['@vitejs/plugin-vue'] = '^4.2.0';
    scripts.dev = 'vite';
    scripts.build = 'vite build';
  }

  // TypeScript dependencies
  if (config.language === 'typescript') {
    devDependencies.typescript = '^5.1.0';
  }

  // Common dev dependencies
  devDependencies['web-ext'] = '^7.6.2';
  scripts['web-ext'] = 'web-ext run --source-dir=dist';
  scripts.preview = 'vite preview';

  const packageJson = {
    name: config.projectName,
    private: true,
    version: '1.0.0',
    description: config.description,
    author: config.author,
    scripts,
    dependencies,
    devDependencies
  };

  await fs.writeFile(
    path.join(projectPath, 'package.json'),
    JSON.stringify(packageJson, null, 2)
  );
}

async function generateReadme(projectPath, config) {
  const readmeContent = `# ${config.projectName}

${config.description}

## Features

- Built with ${config.framework === 'react' ? 'React' : 'Vue.js'} and ${config.language === 'typescript' ? 'TypeScript' : 'JavaScript'}
- Modern Chrome Extension Manifest V3
- Hot reload development with Vite
- ${config.extensionType === 'full' ? 'Full extension with popup, content script, and background script' : `${config.extensionType} extension`}

## Development

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Load the extension in Chrome:
   - Open Chrome and navigate to \`chrome://extensions\`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the \`dist\` folder

## Build

To build the extension for production:

\`\`\`bash
npm run build
\`\`\`

The built extension will be in the \`dist\` folder.

## Testing with web-ext

You can test your extension using Mozilla's web-ext tool:

\`\`\`bash
npm run web-ext
\`\`\`

## Project Structure

\`\`\`
${config.projectName}/
├── public/
│   ├── manifest.json    # Extension manifest
│   └── icons/          # Extension icons
├── src/
│   ├── popup/          # Popup UI components
│   ├── content/        # Content scripts
│   ├── background/     # Background scripts
│   └── shared/         # Shared utilities
├── dist/               # Built extension (generated)
└── package.json
\`\`\`

## Permissions

This extension uses the following permissions:
${config.permissions.map(p => `- \`${p}\``).join('\n')}

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
`;

  await fs.writeFile(path.join(projectPath, 'README.md'), readmeContent);
}

module.exports = { generateTemplateFiles };