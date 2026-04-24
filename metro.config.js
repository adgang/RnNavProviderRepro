const fs = require('fs');
const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * “Strict” resolver is **on by default** for this repro (closer to pnpm / monorepo pressure).
 * Only **this app folder** is watched so we do not crawl all of `contribs/` (avoids noisy
 * `index` resolution issues from unrelated RN trees).
 *
 * Opt out with: `RN_NAV_REPRO_MONOREPO_METRO=0 yarn start` (or `yarn start:vanilla-metro`).
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const useMonorepoMetro = process.env.RN_NAV_REPRO_MONOREPO_METRO !== '0';

const workspaceNodeModules = path.resolve(workspaceRoot, 'node_modules');
const extraNodeModulesPaths = [path.resolve(projectRoot, 'node_modules')];
if (fs.existsSync(workspaceNodeModules)) {
  extraNodeModulesPaths.push(workspaceNodeModules);
}

const monorepoConfig = useMonorepoMetro
  ? {
      watchFolders: [projectRoot],
      resolver: {
        disableHierarchicalLookup: true,
        extraNodeModules: {
          react: path.dirname(
            require.resolve('react/package.json', { paths: [projectRoot] }),
          ),
          'react-native': path.dirname(
            require.resolve('react-native/package.json', {
              paths: [projectRoot],
            }),
          ),
        },
        nodeModulesPaths: extraNodeModulesPaths,
        unstable_enableSymlinks: true,
        unstable_enablePackageExports: true,
        unstable_conditionsByPlatform: {
          ios: ['react-native'],
          android: ['react-native'],
        },
      },
    }
  : {};

module.exports = mergeConfig(getDefaultConfig(projectRoot), monorepoConfig);
