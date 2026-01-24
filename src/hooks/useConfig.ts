import { useState, useEffect, useCallback } from 'react';

/**
 * Runtime configuration loaded from config.json
 * Can be overridden at deployment via environment variables
 */
export interface RuntimeConfig {
  parentSiteUrl: string;
  parentSiteLogo: string;
  parentSiteName: string;
}

const defaultConfig: RuntimeConfig = {
  parentSiteUrl: '',
  parentSiteLogo: '',
  parentSiteName: '',
};

// Global state to avoid re-fetching
let globalConfig: RuntimeConfig = defaultConfig;
let isLoaded = false;
let loadPromise: Promise<void> | null = null;

/**
 * Load configuration from config.json
 */
async function loadConfig(): Promise<void> {
  if (isLoaded) return;

  // If already loading, wait for it
  if (loadPromise) {
    await loadPromise;
    return;
  }

  loadPromise = (async () => {
    try {
      const response = await fetch('/config.json');
      if (response.ok) {
        const data = await response.json();
        globalConfig = {
          parentSiteUrl: data.parentSiteUrl || '',
          parentSiteLogo: data.parentSiteLogo || '',
          parentSiteName: data.parentSiteName || '',
        };
      }
    } catch (error) {
      console.warn('Could not load config.json:', error);
    }
    isLoaded = true;
  })();

  await loadPromise;
}

/**
 * React hook for runtime configuration
 * Loads config from public/config.json on first use
 */
export function useConfig() {
  const [config, setConfig] = useState<RuntimeConfig>(globalConfig);
  const [loaded, setLoaded] = useState(isLoaded);

  useEffect(() => {
    if (!isLoaded) {
      loadConfig().then(() => {
        setConfig(globalConfig);
        setLoaded(true);
      });
    }
  }, []);

  const hasParentSite = useCallback(() => {
    return !!(config.parentSiteUrl && config.parentSiteLogo);
  }, [config.parentSiteUrl, config.parentSiteLogo]);

  return {
    config,
    isLoaded: loaded,
    hasParentSite,
  };
}
