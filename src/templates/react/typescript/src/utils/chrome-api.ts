/**
 * Chrome API wrapper with TypeScript support and error handling
 */

// Storage API wrapper
export const chromeApi = {
  storage: {
    local: {
      get: (keys?: string | string[] | Record<string, any>): Promise<Record<string, any>> => {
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
      
      set: (items: Record<string, any>): Promise<void> => {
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
      
      remove: (keys: string | string[]): Promise<void> => {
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
      
      clear: (): Promise<void> => {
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
      get: (keys?: string | string[] | Record<string, any>): Promise<Record<string, any>> => {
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
      
      set: (items: Record<string, any>): Promise<void> => {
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
      
      remove: (keys: string | string[]): Promise<void> => {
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
      
      clear: (): Promise<void> => {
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
    query: (queryInfo: chrome.tabs.QueryInfo): Promise<chrome.tabs.Tab[]> => {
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
    
    get: (tabId: number): Promise<chrome.tabs.Tab> => {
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
    
    create: (createProperties: chrome.tabs.CreateProperties): Promise<chrome.tabs.Tab> => {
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
    
    update: (tabId: number, updateProperties: chrome.tabs.UpdateProperties): Promise<chrome.tabs.Tab> => {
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
    
    remove: (tabIds: number | number[]): Promise<void> => {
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
    
    sendMessage: (tabId: number, message: any): Promise<any> => {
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
    sendMessage: (message: any): Promise<any> => {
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
    
    getURL: (path: string): string => {
      if (!chrome?.runtime) {
        throw new Error('Chrome runtime API not available');
      }
      return chrome.runtime.getURL(path);
    },
    
    getId: (): string => {
      if (!chrome?.runtime) {
        throw new Error('Chrome runtime API not available');
      }
      return chrome.runtime.id;
    }
  },
  
  // Scripting API wrapper (for MV3)
  scripting: {
    executeScript: (injection: chrome.scripting.ScriptInjection): Promise<chrome.scripting.InjectionResult[]> => {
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
    
    insertCSS: (injection: chrome.scripting.CSSInjection): Promise<void> => {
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
    
    removeCSS: (injection: chrome.scripting.CSSInjection): Promise<void> => {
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
  isDevelopment: (): boolean => {
    return !('update_url' in chrome.runtime.getManifest());
  },
  
  /**
   * Get the current extension version
   */
  getVersion: (): string => {
    return chrome.runtime.getManifest().version;
  },
  
  /**
   * Get the extension name
   */
  getName: (): string => {
    return chrome.runtime.getManifest().name;
  },
  
  /**
   * Open the extension options page
   */
  openOptionsPage: (): void => {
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
  getResourceURL: (path: string): string => {
    return chrome.runtime.getURL(path);
  },
  
  /**
   * Check if a permission is granted
   */
  hasPermission: (permission: string): Promise<boolean> => {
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
  requestPermission: (permission: string): Promise<boolean> => {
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
    info: (message: string, ...args: any[]) => {
      console.log(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    },
    warn: (message: string, ...args: any[]) => {
      console.warn(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    },
    error: (message: string, ...args: any[]) => {
      console.error(`[${chrome.runtime.getManifest().name}] ${message}`, ...args);
    }
  }
};