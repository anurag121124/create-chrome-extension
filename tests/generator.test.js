const { createExtension } = require('../src/generator');
const fs = require('fs-extra');
const path = require('path');

// Mock inquirer
jest.mock('inquirer');
const inquirer = require('inquirer');

describe('Chrome Extension Generator', () => {
  const testProjectPath = path.join(__dirname, 'test-extension');

  beforeEach(async () => {
    // Clean up test directory
    if (await fs.pathExists(testProjectPath)) {
      await fs.remove(testProjectPath);
    }
  });

  afterEach(async () => {
    // Clean up test directory
    if (await fs.pathExists(testProjectPath)) {
      await fs.remove(testProjectPath);
    }
  });

  test('should create React TypeScript extension', async () => {
    inquirer.prompt.mockResolvedValue({
      projectName: 'test-extension',
      description: 'Test extension',
      framework: 'react',
      language: 'typescript',
      extensionType: 'popup',
      permissions: ['activeTab', 'storage'],
      author: 'Test Author'
    });

    await createExtension('test-extension', { skipInstall: true });

    // Check if files were created
    expect(await fs.pathExists(path.join(testProjectPath, 'package.json'))).toBe(true);
    expect(await fs.pathExists(path.join(testProjectPath, 'public/manifest.json'))).toBe(true);
    expect(await fs.pathExists(path.join(testProjectPath, 'src/popup/App.tsx'))).toBe(true);
    
    // Check package.json content
    const packageJson = await fs.readJson(path.join(testProjectPath, 'package.json'));
    expect(packageJson.name).toBe('test-extension');
    expect(packageJson.dependencies.react).toBeDefined();
    expect(packageJson.devDependencies['@types/react']).toBeDefined();
  });

  test('should create Vue JavaScript extension', async () => {
    inquirer.prompt.mockResolvedValue({
      projectName: 'test-vue-extension',
      description: 'Test Vue extension',
      framework: 'vue',
      language: 'javascript',
      extensionType: 'full',
      permissions: ['activeTab', 'tabs'],
      author: 'Test Author'
    });

    await createExtension('test-vue-extension', { skipInstall: true });

    // Check if files were created
    expect(await fs.pathExists(path.join(testProjectPath, 'package.json'))).toBe(true);
    expect(await fs.pathExists(path.join(testProjectPath, 'public/manifest.json'))).toBe(true);
    
    // Check manifest.json for full extension
    const manifest = await fs.readJson(path.join(testProjectPath, 'public/manifest.json'));
    expect(manifest.action).toBeDefined();
    expect(manifest.content_scripts).toBeDefined();
    expect(manifest.background).toBeDefined();
  });
});