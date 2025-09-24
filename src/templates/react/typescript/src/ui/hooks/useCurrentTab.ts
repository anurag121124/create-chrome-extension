import { useState, useEffect } from 'react';
import { chromeApi } from '@utils/chrome-api';

interface TabInfo {
  id?: number;
  url?: string;
  title?: string;
  active?: boolean;
  windowId?: number;
}

/**
 * Hook for managing current tab information
 */
export function useCurrentTab() {
  const [tab, setTab] = useState<TabInfo>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCurrentTab();
    
    // Listen for tab updates
    const handleTabUpdate = (tabId: number, changeInfo: chrome.tabs.TabChangeInfo, updatedTab: chrome.tabs.Tab) => {
      if (updatedTab.active && updatedTab.windowId === tab.windowId) {
        setTab({
          id: updatedTab.id,
          url: updatedTab.url,
          title: updatedTab.title,
          active: updatedTab.active,
          windowId: updatedTab.windowId
        });
      }
    };

    const handleTabActivated = async (activeInfo: chrome.tabs.TabActiveInfo) => {
      try {
        const updatedTab = await chromeApi.tabs.get(activeInfo.tabId);
        setTab({
          id: updatedTab.id,
          url: updatedTab.url,
          title: updatedTab.title,
          active: updatedTab.active,
          windowId: updatedTab.windowId
        });
      } catch (err) {
        console.error('Failed to get active tab:', err);
      }
    };

    if (chrome.tabs && chrome.tabs.onUpdated && chrome.tabs.onActivated) {
      chrome.tabs.onUpdated.addListener(handleTabUpdate);
      chrome.tabs.onActivated.addListener(handleTabActivated);

      return () => {
        chrome.tabs.onUpdated.removeListener(handleTabUpdate);
        chrome.tabs.onActivated.removeListener(handleTabActivated);
      };
    }
  }, []);

  const loadCurrentTab = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const tabs = await chromeApi.tabs.query({ active: true, currentWindow: true });
      
      if (tabs[0]) {
        setTab({
          id: tabs[0].id,
          url: tabs[0].url,
          title: tabs[0].title,
          active: tabs[0].active,
          windowId: tabs[0].windowId
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get current tab');
      console.error('Current tab error:', err);
    } finally {
      setLoading(false);
    }
  };

  const sendMessageToTab = async (message: any) => {
    if (!tab.id) {
      throw new Error('No active tab available');
    }
    
    try {
      return await chrome.tabs.sendMessage(tab.id, message);
    } catch (err) {
      console.error('Failed to send message to tab:', err);
      throw err;
    }
  };

  const executeScript = async (func: () => void) => {
    if (!tab.id) {
      throw new Error('No active tab available');
    }
    
    try {
      return await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: func
      });
    } catch (err) {
      console.error('Failed to execute script:', err);
      throw err;
    }
  };

  return {
    tab,
    loading,
    error,
    reload: loadCurrentTab,
    sendMessageToTab,
    executeScript
  };
}