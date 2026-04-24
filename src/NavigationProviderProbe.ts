import { NavigationProvider as NavProviderFromCore } from '@react-navigation/core';
import { NavigationProvider as NavProviderFromNative } from '@react-navigation/native';
import { NavigationProvider as NavProviderFromNativeAlias } from '@react-navigation/native-repro-alias';

export interface NavigationProviderProbeResult {
  readonly typeofFromNative: string;
  readonly typeofFromNativeAlias: string;
  readonly typeofFromCore: string;
  readonly sameReference: boolean;
  readonly sameReferenceNativeVsAlias: boolean;
}

export function readNavigationProviderProbe(): NavigationProviderProbeResult {
  return {
    typeofFromNative: typeof NavProviderFromNative,
    typeofFromNativeAlias: typeof NavProviderFromNativeAlias,
    typeofFromCore: typeof NavProviderFromCore,
    sameReference: NavProviderFromNative === NavProviderFromCore,
    sameReferenceNativeVsAlias:
      NavProviderFromNative === NavProviderFromNativeAlias,
  };
}
