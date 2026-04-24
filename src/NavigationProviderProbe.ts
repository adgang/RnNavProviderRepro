import { NavigationProvider as NavProviderFromCore } from '@react-navigation/core';
import { NavigationProvider as NavProviderFromNative } from '@react-navigation/native';

export interface NavigationProviderProbeResult {
  readonly typeofFromNative: string;
  readonly typeofFromCore: string;
  readonly sameReference: boolean;
}

export function readNavigationProviderProbe(): NavigationProviderProbeResult {
  return {
    typeofFromNative: typeof NavProviderFromNative,
    typeofFromCore: typeof NavProviderFromCore,
    sameReference: NavProviderFromNative === NavProviderFromCore,
  };
}
