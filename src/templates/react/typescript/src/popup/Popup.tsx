import React, { useState, useEffect } from 'react';
import { chromeApi } from '@utils/chrome-api';

interface Settings {
  enabled: boolean;
  theme: 'light' | 'dark';
}

interface TabInfo {
  id?: number;
  url?: string;
  title?: string;
}

const Popup: React.FC = () => {
  const [settings, setSettings] = useState<Settings>({ enabled: true, theme: 'light' });
  const [currentTab, setCurrentTab] = useState<TabInfo>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      // Load settings
      const data = await chromeApi.storage.local.get(['settings']);
      if (data.settings) {
        setSettings(data.settings);
      }

      // Get current tab info
      const tabs = await chromeApi.tabs.query({ active: true, currentWindow: true });
      if (tabs[0]) {
        setCurrentTab({
          id: tabs[0].id,
          url: tabs[0].url,
          title: tabs[0].title
        });
      }
    } catch (error) {
      console.error('Failed to load initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleEnabled = async () => {
    const newSettings = { ...settings, enabled: !settings.enabled };
    setSettings(newSettings);
    
    try {
      await chromeApi.storage.local.set({ settings: newSettings });
      
      // Update badge
      if (currentTab.id) {
        chrome.action.setBadgeText({
          text: newSettings.enabled ? '' : 'OFF',
          tabId: currentTab.id
        });
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const handleThemeToggle = async () => {
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    const newSettings = { ...settings, theme: newTheme };
    setSettings(newSettings);
    
    try {
      await chromeApi.storage.local.set({ settings: newSettings });
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  };

  const handleHighlightText = async () => {
    if (!currentTab.id) return;
    
    try {
      await chrome.tabs.sendMessage(currentTab.id, {
        type: 'HIGHLIGHT_TEXT',
        text: 'example' // Replace with actual text to highlight
      });
    } catch (error) {
      console.error('Failed to send message to content script:', error);
    }
  };

  const openOptionsPage = () => {
    chrome.runtime.openOptionsPage();
  };

  if (loading) {
    return (
      <div className="popup-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className={`popup-container theme-${settings.theme}`}>
      <header className="popup-header">
        <h1>{{name}}</h1>
        <button 
          className="theme-toggle" 
          onClick={handleThemeToggle}
          title={`Switch to ${settings.theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {settings.theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <main className="popup-main">
        <div className="current-tab">
          <h3>Current Tab</h3>
          <p className="tab-title">{currentTab.title || 'Unknown'}</p>
          <p className="tab-url">{currentTab.url || 'Unknown'}</p>
        </div>

        <div className="controls">
          <div className="control-item">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={handleToggleEnabled}
              />
              <span className="toggle-slider"></span>
              Extension Enabled
            </label>
          </div>

          <button 
            className="action-button"
            onClick={handleHighlightText}
            disabled={!settings.enabled}
          >
            Highlight Text
          </button>

          <button 
            className="action-button secondary"
            onClick={openOptionsPage}
          >
            Open Options
          </button>
        </div>
      </main>

      <footer className="popup-footer">
        <p>Version 1.0.0</p>
      </footer>
    </div>
  );
};

export default Popup;