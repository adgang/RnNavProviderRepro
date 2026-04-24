const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro config closer to a pnpm monorepo setup (watch parent + no hierarchical lookup).
 * Some setups only show `typeof NavigationProvider === "undefined"` for the `@react-navigation/native`
 * barrel import when this style of resolver is combined with workspace layout.
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const monorepoConfig = {
  watchFolders: [workspaceRoot],
  resolver: {
    disableHierarchicalLookup: true,
    extraNodeModules: {
      react: path.dirname(
        require.resolve('react/package.json', { paths: [projectRoot] }),
      ),
      'react-native': path.dirname(
        require.resolve('react-native/package.json', { paths: [projectRoot] }),
      ),
    },
    nodeModulesPaths: [
      path.resolve(projectRoot, 'node_modules'),
      path.resolve(workspaceRoot, 'node_modules'),
    ],
    unstable_enableSymlinks: true,
    unstable_enablePackageExports: true,
    unstable_conditionsByPlatform: {
      ios: ['react-native'],
      android: ['react-native'],
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), monorepoConfig);
