# {{name}}

{{description}}

## Features

- 🚀 Modern Chrome Extension with Manifest V3
- ⚛️ React 18 with JavaScript (ES6+)
- 🎨 Modern UI with dark/light theme support
- 🔧 Vite for fast development and building
- 📦 Pre-configured build system
- 🚀 Modern JavaScript (ES6+) with JSX
- 🔍 ESLint for code quality
- 🎨 CSS custom properties for theming
- 📱 Responsive design
- 🔒 Chrome API wrappers with error handling
- 🎪 Custom React hooks for Chrome APIs
- 🎨 Reusable UI components

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Load extension in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

## Project Structure

```
my-chrome-extension/
├── package.json                 # npm scripts & dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── public/
│   ├── manifest.json           # Chrome MV3 manifest
│   ├── _locales/               # Internationalization
│   │   └── en/messages.json
│   └── icons/                  # Extension icons
│       ├── icon16.png
│       ├── icon48.png
│       └── icon128.png
├── src/
│   ├── background/             # Background service worker
│   │   └── service-worker.ts
│   ├── content/                # Content scripts
│   │   └── contentScript.ts
│   ├── popup/                  # Popup UI
│   │   ├── Popup.tsx
│   │   ├── popup.css
│   │   ├── popup.html
│   │   └── popup.index.tsx
│   ├── options/                # Options page UI
│   │   ├── Options.tsx
│   │   ├── options.css
│   │   ├── options.html
│   │   └── options.index.tsx
│   ├── ui/                     # Shared UI components
│   │   ├── components/
│   │   │   ├── Button.tsx
│   │   │   ├── Toggle.tsx
│   │   │   └── index.ts
│   │   └── hooks/
│   │       ├── useStorage.ts
│   │       ├── useCurrentTab.ts
│   │       └── index.ts
│   ├── styles/                 # Global styles
│   │   └── global.css
│   └── utils/
│       ├── chrome-api.ts       # Chrome API wrappers
│       └── index.ts
├── dist/                       # Build output
└── .gitignore
```

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:watch` - Build in watch mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking
- `npm run clean` - Clean build directory

### Chrome Extension Features

#### Background Service Worker
- Handles extension lifecycle events
- Manages storage and settings
- Processes messages from content scripts and popup
- Updates badge and context menus

#### Content Script
- Runs on web pages
- Handles page interaction
- Communicates with background script
- Provides text highlighting and selection features

#### Popup Interface
- Modern React-based UI
- Theme switching (light/dark)
- Extension controls and settings
- Current tab information display

#### Options Page
- Comprehensive settings management
- Keyboard shortcuts configuration
- Data import/export functionality
- Advanced customization options

#### Chrome API Integration
- Type-safe Chrome API wrappers
- Error handling and fallbacks
- Storage management utilities
- Tab and scripting API helpers

### Custom Hooks

#### useStorage
```typescript
const { value, setValue, loading, error } = useStorage('settings', {
  defaultValue: { enabled: true },
  storageArea: 'local'
});
```

#### useCurrentTab
```typescript
const { tab, loading, sendMessageToTab, executeScript } = useCurrentTab();
```

### UI Components

#### Button
```tsx
<Button 
  variant="primary" 
  size="medium" 
  loading={isLoading}
  onClick={handleClick}
>
  Click me
</Button>
```

#### Toggle
```tsx
<Toggle 
  checked={enabled}
  onChange={setEnabled}
  label="Enable feature"
  description="Toggle this feature on/off"
/>
```

## Customization

### Theming
The extension supports both light and dark themes using CSS custom properties. You can customize colors in `src/styles/global.css`:

```css
:root {
  --color-primary-light: #007cba;
  --color-primary-dark: #4fc3f7;
  /* Add your custom colors */
}
```

### Adding New Features
1. Create components in `src/ui/components/`
2. Add hooks in `src/ui/hooks/`
3. Extend Chrome API wrappers in `src/utils/chrome-api.ts`
4. Update manifest permissions if needed

### Internationalization
Add translations in `public/_locales/{language}/messages.json`:

```json
{
  "myMessage": {
    "message": "Hello World!",
    "description": "Greeting message"
  }
}
```

Use in code:
```typescript
const message = chrome.i18n.getMessage('myMessage');
```

## Building for Production

1. **Build the extension:**
   ```bash
   npm run build
   ```

2. **Package for Chrome Web Store:**
   - Zip the `dist` folder
   - Upload to Chrome Web Store Developer Dashboard

3. **Test before publishing:**
   - Load unpacked extension from `dist` folder
   - Test all features thoroughly
   - Check console for errors

## Browser Support

- Chrome 88+ (Manifest V3 support)
- Chromium-based browsers (Edge, Brave, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [React Documentation](https://reactjs.org/docs/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)