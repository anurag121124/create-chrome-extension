// Content script that runs on web pages
import { chromeApi } from '@utils/chrome-api';

console.log('Content script loaded on:', window.location.href);

// Initialize content script
class ContentScript {
  private isInitialized = false;

  constructor() {
    this.init();
  }

  private async init() {
    if (this.isInitialized) return;
    
    try {
      // Get extension settings
      const data = await chromeApi.storage.local.get(['settings']);
      const settings = data.settings || { enabled: true };
      
      if (!settings.enabled) {
        console.log('Extension disabled for this page');
        return;
      }
      
      this.setupEventListeners();
      this.injectUI();
      this.isInitialized = true;
      
      console.log('Content script initialized successfully');
    } catch (error) {
      console.error('Failed to initialize content script:', error);
    }
  }

  private setupEventListeners() {
    // Listen for messages from background script and popup
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      console.log('Content script received message:', message);
      
      switch (message.type) {
        case 'PAGE_READY':
          this.onPageReady();
          break;
          
        case 'GET_PAGE_INFO':
          sendResponse({
            url: window.location.href,
            title: document.title,
            selection: window.getSelection()?.toString() || ''
          });
          break;
          
        case 'HIGHLIGHT_TEXT':
          this.highlightText(message.text);
          break;
          
        default:
          console.warn('Unknown message type:', message.type);
      }
      
      return true; // Keep message channel open
    });

    // Listen for page events
    document.addEventListener('selectionchange', () => {
      const selection = window.getSelection()?.toString();
      if (selection && selection.trim().length > 0) {
        this.onTextSelected(selection);
      }
    });
  }

  private onPageReady() {
    console.log('Page is ready, content script can perform actions');
    
    // Send tab info to background
    chrome.runtime.sendMessage({
      type: 'GET_TAB_INFO'
    }).catch(error => {
      console.debug('Could not communicate with background script:', error);
    });
  }

  private onTextSelected(text: string) {
    console.log('Text selected:', text);
    
    // Example: Send selected text to background
    chrome.runtime.sendMessage({
      type: 'TEXT_SELECTED',
      text: text.substring(0, 100) // Limit text length
    }).catch(error => {
      console.debug('Could not send selection to background:', error);
    });
  }

  private highlightText(searchText: string) {
    if (!searchText) return;
    
    // Remove existing highlights
    this.removeHighlights();
    
    // Create highlight style if not exists
    if (!document.getElementById('extension-highlight-style')) {
      const style = document.createElement('style');
      style.id = 'extension-highlight-style';
      style.textContent = `
        .extension-highlight {
          background-color: #ffff00 !important;
          color: #000000 !important;
          padding: 1px 2px !important;
          border-radius: 2px !important;
        }
      `;
      document.head.appendChild(style);
    }
    
    // Highlight text (simple implementation)
    this.walkTextNodes(document.body, (textNode) => {
      const text = textNode.textContent || '';
      if (text.toLowerCase().includes(searchText.toLowerCase())) {
        const parent = textNode.parentNode;
        if (parent && parent.nodeName !== 'SCRIPT' && parent.nodeName !== 'STYLE') {
          const highlightedHTML = text.replace(
            new RegExp(searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
            '<span class="extension-highlight">$&</span>'
          );
          
          const wrapper = document.createElement('span');
          wrapper.innerHTML = highlightedHTML;
          parent.replaceChild(wrapper, textNode);
        }
      }
    });
  }

  private removeHighlights() {
    const highlights = document.querySelectorAll('.extension-highlight');
    highlights.forEach(highlight => {
      const parent = highlight.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(highlight.textContent || ''), highlight);
        parent.normalize();
      }
    });
  }

  private walkTextNodes(node: Node, callback: (textNode: Text) => void) {
    if (node.nodeType === Node.TEXT_NODE) {
      callback(node as Text);
    } else {
      for (let i = 0; i < node.childNodes.length; i++) {
        this.walkTextNodes(node.childNodes[i], callback);
      }
    }
  }

  private injectUI() {
    // Example: Inject a floating button or UI element
    // This is optional and depends on your extension's needs
    
    const button = document.createElement('div');
    button.id = 'extension-floating-button';
    button.innerHTML = '🔧';
    button.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      width: 40px;
      height: 40px;
      background: #007cba;
      color: white;
      border: none;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10000;
      font-size: 16px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
    `;
    
    button.addEventListener('click', () => {
      // Open popup or perform action
      chrome.runtime.sendMessage({
        type: 'FLOATING_BUTTON_CLICKED',
        url: window.location.href
      });
    });
    
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(button);
  }
}

// Initialize content script when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new ContentScript());
} else {
  new ContentScript();
}