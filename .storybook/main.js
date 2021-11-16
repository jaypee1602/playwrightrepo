module.exports = {
  "stories": ['../projects/teal-ui/**/*.stories.@(ts|js|mdx)'],
  "addons": [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-knobs"
  ],
  "core": {
    "builder": "webpack5"
  }
}
