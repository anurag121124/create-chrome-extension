/**
 * Chrome API wrapper with error handling
 */

// Storage API wrapper
export const chromeApi = {
  storage: {
    local: {
      get: (keys) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.local) {
            reject(new Error('Chrome storage API not available'));
            return;
          }
          
          chrome.storage.local.get(keys, (result) => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve(result);
            }
          });
        });
      },
      
      set: (items) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.local) {
            reject(new Error('Chrome storage API not available'));
            return;
          }
          
          chrome.storage.local.set(items, () => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      },
      
      remove: (keys) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.local) {
            reject(new Error('Chrome storage API not available'));
            return;
          }
          
          chrome.storage.local.remove(keys, () => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      },
      
      clear: () => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.local) {
            reject(new Error('Chrome storage API not available'));
            return;
          }
          
          chrome.storage.local.clear(() => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      }
    },
    
    sync: {
      get: (keys) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.sync) {
            reject(new Error('Chrome sync storage API not available'));
            return;
          }
          
          chrome.storage.sync.get(keys, (result) => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve(result);
            }
          });
        });
      },
      
      set: (items) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.sync) {
            reject(new Error('Chrome sync storage API not available'));
            return;
          }
          
          chrome.storage.sync.set(items, () => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      },
      
      remove: (keys) => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.sync) {
            reject(new Error('Chrome sync storage API not available'));
            return;
          }
          
          chrome.storage.sync.remove(keys, () => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      },
      
      clear: () => {
        return new Promise((resolve, reject) => {
          if (!chrome?.storage?.sync) {
            reject(new Error('Chrome sync storage API not available'));
            return;
          }
          
          chrome.storage.sync.clear(() => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve();
            }
          });
        });
      }
    }
  },
  
  // Tabs API wrapper
  tabs: {
    query: (queryInfo) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.query(queryInfo, (tabs) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(tabs);
          }
        });
      });
    },
    
    get: (tabId) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.get(tabId, (tab) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(tab);
          }
        });
      });
    },
    
    create: (createProperties) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.create(createProperties, (tab) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(tab);
          }
        });
      });
    },
    
    update: (tabId, updateProperties) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.update(tabId, updateProperties, (tab) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(tab);
          }
        });
      });
    },
    
    remove: (tabIds) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.remove(tabIds, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve();
          }
        });
      });
    },
    
    sendMessage: (tabId, message) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.tabs) {
          reject(new Error('Chrome tabs API not available'));
          return;
        }
        
        chrome.tabs.sendMessage(tabId, message, (response) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(response);
          }
        });
      });
    }
  },
  
  // Runtime API wrapper
  runtime: {
    sendMessage: (message) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.runtime) {
          reject(new Error('Chrome runtime API not available'));
          return;
        }
        
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(response);
          }
        });
      });
    },
    
    getURL: (path) => {
      if (!chrome?.runtime) {
        throw new Error('Chrome runtime API not available');
      }
      return chrome.runtime.getURL(path);
    },
    
    getId: () => {
      if (!chrome?.runtime) {
        throw new Error('Chrome runtime API not available');
      }
      return chrome.runtime.id;
    },
    
    openOptionsPage: () => {
      if (chrome.runtime.openOptionsPage) {
        chrome.runtime.openOptionsPage();
      } else {
        // Fallback for older Chrome versions
        window.open(chrome.runtime.getURL('options/options.html'));
      }
    }
  },
  
  // Scripting API wrapper (for MV3)
  scripting: {
    executeScript: (injection) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.scripting) {
          reject(new Error('Chrome scripting API not available'));
          return;
        }
        
        chrome.scripting.executeScript(injection, (results) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(results);
          }
        });
      });
    },
    
    insertCSS: (injection) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.scripting) {
          reject(new Error('Chrome scripting API not available'));
          return;
        }
        
        chrome.scripting.insertCSS(injection, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve();
          }
        });
      });
    },
    
    removeCSS: (injection) => {
      return new Promise((resolve, reject) => {
        if (!chrome?.scripting) {
          reject(new Error('Chrome scripting API not available'));
          return;
        }
        
        chrome.scripting.removeCSS(injection, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve();
          }
        });
      });
    }
  }
};

// Helper functions for common Chrome extension tasks
export const extensionHelpers = {
  /**
   * Check if the extension is running in development mode
   */
  isDevelopment: () => {
    return !('update_url' in chrome.runtime.getManifest());
  },
  
  /**
   * Get the current extension version
   */
  getVersion: () => {
    return chrome.runtime.getManifest().version;
  },
  
  /**
   * Get the extension name
   */
  getName: () => {
    return chrome.runtime.getManifest().name;
  },
  
  /**
   * Open the extension options page
   */
  openOptionsPage: () => {
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      // Fallback for older Chrome versions
      window.open(chrome.runtime.getURL('options/options.html'));
    }
  },
  
  /**
   * Get a resource URL for the extension
   */
  getResourceURL: (path) => {
    return chrome.runtime.getURL(path);
  },
  
  /**
   * Check if a permission is granted
   */
  hasPermission: (permission) => {
    return new Promise((resolve) => {
      if (!chrome?.permissions) {
        resolve(false);
        return;
      }
      
      chrome.permissions.contains({ permissions: [permission] }, resolve);
    });
  },
  
  /**
   * Request a permission
   */
  requestPermission: (permission) => {
    return new Promise((resolve) => {
      if (!chrome?.permissions) {
        resolve(false);
        return;
      }
      
      chrome.permissions.request({ permissions: [permission] }, resolve);
    });
  },
  
  /**
   * Log messages with extension context
   */
  log: {
    info: (message, ...args) => {
      console.log(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    },
    warn: (message, ...args) => {
      console.warn(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    },
    error: (message, ...args) => {
      console.error(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    }
  }
};