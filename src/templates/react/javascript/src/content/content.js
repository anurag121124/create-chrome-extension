// Content script for {{projectName}}
console.log('{{projectName}} content script loaded');

// Example: Add a floating button to the page
function createFloatingButton() {
  const button = document.createElement('div');
  button.id = '{{projectName}}-floating-btn';
  button.innerHTML = '{{projectName}}';
  button.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    background: #667eea;
    color: white;
    padding: 10px 15px;
    border-radius: 25px;
    font-family: Arial, sans-serif;
    font-size: 12px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    transition: all 0.3s ease;
  `;
  
  button.addEventListener('click', () => {
    alert('Hello from {{projectName}} content script!');
  });
  
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.1)';
    button.style.background = '#764ba2';
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
    button.style.background = '#667eea';
  });
  
  document.body.appendChild(button);
}

// Wait for page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createFloatingButton);
} else {
  createFloatingButton();
}

// Listen for messages from popup or background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'ping') {
    sendResponse({ status: 'pong from content script' });
  }
});