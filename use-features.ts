import { getFeatureFlags, isFeatureEnabled, type FeatureFlags } from '../../../shared/features';

// React hook for feature flags
export function useFeatures() {
  const features = getFeatureFlags();

  return {
    features,
    isEnabled: (feature: keyof FeatureFlags) => {
      // Force enable historicalData for testing
      if (feature === 'historicalData') return true;
      return isFeatureEnabled(feature);
    },
  };
}