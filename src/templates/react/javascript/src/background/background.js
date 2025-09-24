// Background service worker for Chrome MV3
import { chromeApi } from '../utils/chrome-api.js';

console.log('Background service worker loaded');

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details);
  
  if (details.reason === 'install') {
    // Set default settings
    chromeApi.storage.local.set({
      settings: {
        enabled: true,
        theme: 'light'
      },
      installDate: new Date().toISOString()
    });
  }

  // Create context menu (optional)
  chrome.contextMenus.create({
    id: '{{projectName}}-context',
    title: '{{projectName}} Action',
    contexts: ['selection', 'page']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === '{{projectName}}-context') {
    chrome.tabs.sendMessage(tab.id, {
      action: 'contextMenuClicked',
      selectionText: info.selectionText
    });
  }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);
  
  switch (request.action) {
    case 'getData':
      chrome.storage.local.get(['extensionData'], (result) => {
        sendResponse({ data: result.extensionData });
      });
      return true; // Keep message channel open for async response
      
    case 'saveData':
      chrome.storage.local.set({ extensionData: request.data }, () => {
        sendResponse({ success: true });
      });
      return true;
      
    default:
      sendResponse({ error: 'Unknown action' });
  }
});

// Handle tab updates (optional)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('Tab updated:', tab.url);
  }
});

// Example: Badge management
function updateBadge(text, color = '#667eea') {
  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
}

// Set initial badge
updateBadge('ON');