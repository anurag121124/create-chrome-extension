import React, { useState, useEffect } from 'react';
import { chromeApi } from '../utils/chrome-api.js';
import './popup.css';

function App() {
  const [activeTab, setActiveTab] = useState(null);
  const [settings, setSettings] = useState({ enabled: false, theme: 'light' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Get current active tab
      const tabs = await chromeApi.tabs.query({ active: true, currentWindow: true });
      setActiveTab(tabs[0]);

      // Load settings from storage
      const { settings: savedSettings } = await chromeApi.storage.local.get('settings');
      if (savedSettings) {
        setSettings(savedSettings);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleEnabled = async () => {
    const newSettings = { ...settings, enabled: !settings.enabled };
    setSettings(newSettings);
    
    try {
      await chromeApi.storage.local.set({ settings: newSettings });
      
      // Send message to content script
      if (activeTab) {
        chromeApi.tabs.sendMessage(activeTab.id, {
          type: 'TOGGLE_FEATURE',
          enabled: newSettings.enabled
        }).catch(error => {
          console.debug('Could not send message to content script:', error);
        });
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleThemeChange = async (theme) => {
    const newSettings = { ...settings, theme };
    setSettings(newSettings);
    
    try {
      await chromeApi.storage.local.set({ settings: newSettings });
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const handleOpenOptions = () => {
    chromeApi.runtime.openOptionsPage();
  };

  const handleInjectScript = async () => {
    if (activeTab) {
      try {
        await chromeApi.scripting.executeScript({
          target: { tabId: activeTab.id },
          function: () => {
            const message = document.createElement('div');
            message.style.cssText = `
              position: fixed;
              top: 20px;
              left: 50%;
              transform: translateX(-50%);
              background: #4CAF50;
              color: white;
              padding: 12px 20px;
              border-radius: 4px;
              z-index: 10000;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            `;
            message.textContent = 'Hello from Chrome Extension!';
            document.body.appendChild(message);
            
            setTimeout(() => message.remove(), 3000);
          }
        });
      } catch (error) {
        console.error('Error injecting script:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="app loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className={`app theme-${settings.theme}`}>
      <header className="app-header">
        <h1>{{name}}</h1>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => handleThemeChange(settings.theme === 'light' ? 'dark' : 'light')}
            title="Toggle theme"
          >
            {settings.theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="tab-info">
          <h3>Current Tab</h3>
          {activeTab ? (
            <div className="tab-details">
              <p className="tab-title">{activeTab.title}</p>
              <p className="tab-url">{activeTab.url}</p>
            </div>
          ) : (
            <p>No active tab found</p>
          )}
        </div>

        <div className="controls">
          <div className="control-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={handleToggleEnabled}
              />
              <span className="toggle-slider"></span>
              <span className="toggle-text">
                Extension {settings.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </label>
          </div>

          <div className="actions">
            <button
              className="btn btn-primary"
              onClick={handleInjectScript}
              disabled={!activeTab}
            >
              Inject Script
            </button>
            
            <button
              className="btn btn-secondary"
              onClick={handleOpenOptions}
            >
              Options
            </button>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>{{description}}</p>
      </footer>
    </div>
  );
}

export default App;