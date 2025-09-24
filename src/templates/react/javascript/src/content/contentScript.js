// Content script for Chrome extension
import { chromeApi } from '../utils/chrome-api.js';

console.log('Content script loaded');

class ContentScript {
  constructor() {
    this.init();
  }

  async init() {
    console.log('Initializing content script on:', window.location.href);
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
    } else {
      this.onDOMReady();
    }

    // Listen for messages from background script
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep message channel open
    });
  }

  onDOMReady() {
    console.log('DOM ready, setting up content script features');
    
    // Add your DOM manipulation logic here
    this.setupUI();
    this.bindEvents();
  }

  setupUI() {
    // Example: Add a floating button
    this.createFloatingButton();
  }

  createFloatingButton() {
    const existingButton = document.getElementById('extension-floating-btn');
    if (existingButton) return;

    const button = document.createElement('div');
    button.id = 'extension-floating-btn';
    button.innerHTML = '🔧';
    button.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      background: #4CAF50;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 9999;
      font-size: 20px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
    `;

    button.addEventListener('click', () => {
      this.handleButtonClick();
    });

    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });

    document.body.appendChild(button);
  }

  bindEvents() {
    // Add event listeners for page interactions
    document.addEventListener('keydown', (event) => {
      if (event.ctrlKey && event.key === 'e') {
        event.preventDefault();
        this.toggleExtensionFeature();
      }
    });
  }

  handleButtonClick() {
    console.log('Extension button clicked');
    
    // Send message to background script
    chrome.runtime.sendMessage({
      type: 'BUTTON_CLICKED',
      url: window.location.href,
      timestamp: Date.now()
    });

    // Example: Show notification
    this.showNotification('Extension activated!', 'success');
  }

  toggleExtensionFeature() {
    console.log('Toggling extension feature');
    
    // Your feature toggle logic here
    chromeApi.storage.local.get('enabled').then(({ enabled }) => {
      const newState = !enabled;
      chromeApi.storage.local.set({ enabled: newState });
      
      this.showNotification(
        `Extension ${newState ? 'enabled' : 'disabled'}`,
        newState ? 'success' : 'info'
      );
    });
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      padding: 12px 20px;
      background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
      color: white;
      border-radius: 4px;
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          notification.remove();
        }, 300);
      }
    }, 3000);
  }

  handleMessage(message, sender, sendResponse) {
    console.log('Content script received message:', message);
    
    switch (message.type) {
      case 'PAGE_READY':
        console.log('Page ready message received');
        sendResponse({ status: 'ready' });
        break;
        
      case 'GET_PAGE_INFO':
        sendResponse({
          url: window.location.href,
          title: document.title,
          selection: window.getSelection().toString()
        });
        break;
        
      case 'HIGHLIGHT_TEXT':
        this.highlightText(message.text);
        sendResponse({ status: 'highlighted' });
        break;
        
      default:
        console.warn('Unknown message type:', message.type);
    }
  }

  highlightText(text) {
    if (!text) return;
    
    // Simple text highlighting implementation
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    
    const textNodes = [];
    let node;
    
    while (node = walker.nextNode()) {
      if (node.textContent.includes(text)) {
        textNodes.push(node);
      }
    }
    
    textNodes.forEach(textNode => {
      const parent = textNode.parentNode;
      const content = textNode.textContent;
      const parts = content.split(text);
      
      if (parts.length > 1) {
        const fragment = document.createDocumentFragment();
        
        parts.forEach((part, index) => {
          fragment.appendChild(document.createTextNode(part));
          
          if (index < parts.length - 1) {
            const highlight = document.createElement('mark');
            highlight.textContent = text;
            highlight.style.backgroundColor = 'yellow';
            fragment.appendChild(highlight);
          }
        });
        
        parent.replaceChild(fragment, textNode);
      }
    });
  }
}

// Initialize content script
new ContentScript();