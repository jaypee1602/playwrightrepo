const baseConfig = require('../../tailwind.config');

module.exports = {
  ...baseConfig,
  content: [
    './src/**/*.{html,ts}',
    ...baseConfig.content,
  ],
  theme: {
    ...baseConfig.theme,
    extend: {
      ...baseConfig.theme?.extend,
    },
  },
  plugins: [
    ...(baseConfig.plugins || []),
  ],
};
