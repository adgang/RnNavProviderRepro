const reactNativeJestPreset = require('@react-native/jest-preset/jest-preset');

/** @type {import('jest').Config} */
module.exports = {
  ...reactNativeJestPreset,
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)/)',
  ],
};
