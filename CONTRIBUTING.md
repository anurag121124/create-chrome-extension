# Contributing to Create Chrome Extension

Thank you for your interest in contributing to this project! This guide will help you get started.

## Development Setup

1. Fork and clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run tests:
   ```bash
   npm test
   ```

## Project Structure

```
create-chrome-extension/
├── bin/cli.js              # CLI entry point
├── src/
│   ├── generator.js        # Main generator logic
│   ├── utils/              # Utility functions
│   └── templates/          # Template files
│       ├── react/
│       │   ├── javascript/
│       │   └── typescript/
│       ├── vue/
│       │   ├── javascript/
│       │   └── typescript/
│       └── common/         # Shared templates
├── tests/                  # Test files
└── package.json
```

## Adding New Templates

To add support for a new framework or template variation:

1. Create a new directory in `src/templates/`
2. Add the necessary template files with Mustache variables
3. Update the generator logic in `src/generator.js`
4. Add tests for the new template
5. Update documentation

## Template Variables

Templates use Mustache for variable substitution. Available variables:

- `{{projectName}}` - Project name
- `{{description}}` - Project description
- `{{framework}}` - Selected framework
- `{{language}}` - Selected language
- `{{extensionType}}` - Extension type
- `{{permissions}}` - Array of permissions
- `{{author}}` - Author name

## Testing

- Run all tests: `npm test`
- Run tests in watch mode: `npm run test:watch`
- Generate coverage report: `npm run test:coverage`

## Code Style

- Use ESLint for code linting
- Follow existing code patterns
- Write tests for new functionality
- Update documentation as needed

## Submitting Changes

1. Create a feature branch from `main`
2. Make your changes
3. Add/update tests as needed
4. Ensure all tests pass
5. Update documentation
6. Submit a pull request

## Release Process

1. Update version in `package.json`
2. Update CHANGELOG.md
3. Create a git tag
4. Publish to npm

## Questions?

Feel free to open an issue for any questions or suggestions!