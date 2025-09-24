import React, { useState, useEffect } from 'react';
import { chromeApi } from '@utils/chrome-api';

interface Settings {
  enabled: boolean;
  theme: 'light' | 'dark';
  autoHighlight: boolean;
  highlightColor: string;
  shortcuts: {
    toggleExtension: string;
    openPopup: string;
  };
}

const defaultSettings: Settings = {
  enabled: true,
  theme: 'light',
  autoHighlight: false,
  highlightColor: '#ffff00',
  shortcuts: {
    toggleExtension: 'Ctrl+Shift+E',
    openPopup: 'Ctrl+Shift+P'
  }
};

const Options: React.FC = () => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await chromeApi.storage.local.get(['settings']);
      if (data.settings) {
        setSettings({ ...defaultSettings, ...data.settings });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      showMessage('error', 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      await chromeApi.storage.local.set({ settings });
      showMessage('success', 'Settings saved successfully!');
    } catch (error) {
      console.error('Failed to save settings:', error);
      showMessage('error', 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSettingChange = (key: keyof Settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleShortcutChange = (key: keyof Settings['shortcuts'], value: string) => {
    setSettings(prev => ({
      ...prev,
      shortcuts: { ...prev.shortcuts, [key]: value }
    }));
  };

  const resetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      setSettings(defaultSettings);
    }
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'extension-settings.json';
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const importSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target?.result as string);
        setSettings({ ...defaultSettings, ...importedSettings });
        showMessage('success', 'Settings imported successfully!');
      } catch (error) {
        showMessage('error', 'Invalid settings file');
      }
    };
    reader.readAsText(file);
  };

  if (loading) {
    return (
      <div className="options-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className={`options-container theme-${settings.theme}`}>
      <header className="options-header">
        <h1>{{name}} - Options</h1>
        <div className="header-actions">
          <button 
            className="theme-toggle" 
            onClick={() => handleSettingChange('theme', settings.theme === 'light' ? 'dark' : 'light')}
            title={`Switch to ${settings.theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {settings.theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <main className="options-main">
        {message && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <section className="settings-section">
          <h2>General Settings</h2>
          
          <div className="setting-item">
            <label className="setting-label">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={(e) => handleSettingChange('enabled', e.target.checked)}
              />
              <span className="checkmark"></span>
              Enable Extension
            </label>
            <p className="setting-description">
              Toggle the extension on/off globally
            </p>
          </div>

          <div className="setting-item">
            <label className="setting-label">
              <input
                type="checkbox"
                checked={settings.autoHighlight}
                onChange={(e) => handleSettingChange('autoHighlight', e.target.checked)}
              />
              <span className="checkmark"></span>
              Auto Highlight Text
            </label>
            <p className="setting-description">
              Automatically highlight selected text on web pages
            </p>
          </div>

          <div className="setting-item">
            <label className="setting-label-block">
              Highlight Color
            </label>
            <div className="color-input-container">
              <input
                type="color"
                value={settings.highlightColor}
                onChange={(e) => handleSettingChange('highlightColor', e.target.value)}
                className="color-input"
              />
              <input
                type="text"
                value={settings.highlightColor}
                onChange={(e) => handleSettingChange('highlightColor', e.target.value)}
                className="color-text-input"
                placeholder="#ffff00"
              />
            </div>
            <p className="setting-description">
              Choose the color for text highlighting
            </p>
          </div>
        </section>

        <section className="settings-section">
          <h2>Keyboard Shortcuts</h2>
          
          <div className="setting-item">
            <label className="setting-label-block">
              Toggle Extension
            </label>
            <input
              type="text"
              value={settings.shortcuts.toggleExtension}
              onChange={(e) => handleShortcutChange('toggleExtension', e.target.value)}
              className="shortcut-input"
              placeholder="Ctrl+Shift+E"
            />
            <p className="setting-description">
              Keyboard shortcut to toggle the extension
            </p>
          </div>

          <div className="setting-item">
            <label className="setting-label-block">
              Open Popup
            </label>
            <input
              type="text"
              value={settings.shortcuts.openPopup}
              onChange={(e) => handleShortcutChange('openPopup', e.target.value)}
              className="shortcut-input"
              placeholder="Ctrl+Shift+P"
            />
            <p className="setting-description">
              Keyboard shortcut to open the popup
            </p>
          </div>
        </section>

        <section className="settings-section">
          <h2>Data Management</h2>
          
          <div className="data-actions">
            <button className="action-button secondary" onClick={exportSettings}>
              Export Settings
            </button>
            
            <label htmlFor="import-settings" className="action-button secondary file-button">
              Import Settings
              <input
                id="import-settings"
                type="file"
                accept=".json"
                onChange={importSettings}
                style={{ display: 'none' }}
              />
            </label>
            
            <button className="action-button danger" onClick={resetSettings}>
              Reset to Defaults
            </button>
          </div>
        </section>
      </main>

      <footer className="options-footer">
        <div className="footer-actions">
          <button 
            className="save-button"
            onClick={saveSettings}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
        <p className="version-info">Version 1.0.0</p>
      </footer>
    </div>
  );
};

export default Options;