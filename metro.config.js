// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add support for resolving langsmith and other Node.js modules
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'langsmith': require.resolve('langsmith'),
};

// Configure resolver to handle Node.js-style imports
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Handle langsmith singleton imports
  if (moduleName === 'langsmith/singletons/traceable') {
    try {
      return {
        type: 'sourceFile',
        filePath: require.resolve('langsmith'),
      };
    } catch (e) {
      // If langsmith can't be resolved, return a mock
      return {
        type: 'empty',
      };
    }
  }
  
  // Default resolver
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;

