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
      }
    });
  }
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Message received in background:', message);
  
  switch (message.type) {
    case 'GET_TAB_INFO':
      if (sender.tab) {
        sendResponse({
          tabId: sender.tab.id,
          url: sender.tab.url,
          title: sender.tab.title
        });
      }
      break;
      
    case 'UPDATE_BADGE':
      if (sender.tab) {
        chrome.action.setBadgeText({
          text: message.text,
          tabId: sender.tab.id
        });
        chrome.action.setBadgeBackgroundColor({
          color: message.color || '#4CAF50',
          tabId: sender.tab.id
        });
      }
      break;
      
    default:
      console.warn('Unknown message type:', message.type);
  }
  
  return true; // Keep message channel open for async response
});

// Handle tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('Tab updated:', tab.url);
    
    // Send message to content script when page is ready
    chrome.tabs.sendMessage(tabId, {
      type: 'PAGE_READY',
      url: tab.url
    }).catch(error => {
      // Ignore errors for pages where content script is not injected
      console.debug('Could not send message to tab:', error);
    });
  }
});

// Handle context menu clicks (if you add context menus)
chrome.contextMenus?.onClicked?.addListener((info, tab) => {
  console.log('Context menu clicked:', info, tab);
  
  // Handle context menu actions here
});

// Keep service worker alive (if needed)
const keepAlive = () => setInterval(chrome.runtime.getPlatformInfo, 20000);
chrome.runtime.onStartup.addListener(keepAlive);
keepAlive();