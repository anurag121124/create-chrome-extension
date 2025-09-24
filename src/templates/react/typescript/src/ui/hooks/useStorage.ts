import { useState, useEffect } from 'react';
import { chromeApi } from '@utils/chrome-api';

interface UseStorageOptions {
  defaultValue?: any;
  storageArea?: 'local' | 'sync';
}

/**
 * Hook for managing Chrome extension storage
 */
export function useStorage<T>(key: string, options: UseStorageOptions = {}) {
  const { defaultValue, storageArea = 'local' } = options;
  const [value, setValue] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadValue();
  }, [key]);

  const loadValue = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const storage = storageArea === 'sync' ? chromeApi.storage.sync : chromeApi.storage.local;
      const result = await storage.get([key]);
      
      if (result[key] !== undefined) {
        setValue(result[key]);
      } else if (defaultValue !== undefined) {
        setValue(defaultValue);
        await storage.set({ [key]: defaultValue });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load storage');
      console.error('Storage load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateValue = async (newValue: T) => {
    try {
      setError(null);
      const storage = storageArea === 'sync' ? chromeApi.storage.sync : chromeApi.storage.local;
      
      await storage.set({ [key]: newValue });
      setValue(newValue);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save storage');
      console.error('Storage save error:', err);
      throw err;
    }
  };

  const removeValue = async () => {
    try {
      setError(null);
      const storage = storageArea === 'sync' ? chromeApi.storage.sync : chromeApi.storage.local;
      
      await storage.remove(key);
      setValue(defaultValue);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove storage');
      console.error('Storage remove error:', err);
      throw err;
    }
  };

  return {
    value,
    setValue: updateValue,
    removeValue,
    loading,
    error,
    reload: loadValue
  };
}