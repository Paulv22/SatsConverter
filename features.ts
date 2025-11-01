// Feature flags for experimental features
export interface FeatureFlags {
  // Add new experimental features here
  experimentalCharts: boolean;
  advancedCalculator: boolean;
  priceAlerts: boolean;
  historicalData: boolean;
}

// Default feature flags - set to false for production
export const DEFAULT_FEATURES: FeatureFlags = {
  experimentalCharts: false,
  advancedCalculator: false,
  priceAlerts: false,
  historicalData: false,
};

// Development feature flags - enable features for testing
export const DEV_FEATURES: FeatureFlags = {
  experimentalCharts: false,
  advancedCalculator: true,
  priceAlerts: false,
  historicalData: true,
};

// Get feature flags based on environment
export function getFeatureFlags(): FeatureFlags {
  // Always enable dev features in Replit development environment
  const isDev = (typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' || 
    window.location.hostname.includes('replit.dev') ||
    window.location.hostname.includes('replit.co')
  )) || (typeof process !== 'undefined' && process.env.NODE_ENV === 'development');
  
  return isDev ? DEV_FEATURES : DEFAULT_FEATURES;
}

// Individual feature checks
export function isFeatureEnabled(feature: keyof FeatureFlags): boolean {
  const flags = getFeatureFlags();
  return flags[feature];
}