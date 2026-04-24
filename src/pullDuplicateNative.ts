/**
 * Side-effect: pull a *second* physical install of `@react-navigation/native` into the Metro graph.
 * Monorepos / hoisting bugs often need two copies before `NavigationProvider` goes undefined on one path.
 */
import { NavigationProvider } from '@react-navigation/native-repro-alias';

export const duplicateInstallNavigationProviderTypeof: string =
  typeof NavigationProvider;
