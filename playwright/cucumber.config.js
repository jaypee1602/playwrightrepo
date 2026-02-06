/**
 * Cucumber Configuration
 * Main configuration for running Playwright tests with Cucumber/BDD
 */

module.exports = {
  default: {
    require: [
      'tests/step_definitions/**/*.ts',
      'tests/support/hooks/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      '@cucumber/pretty-formatter'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    publishQuiet: true,
    dryRun: false,
    parallel: 2,
    retry: 1
  },
  smoke: {
    require: [
      'tests/step_definitions/**/*.ts',
      'tests/support/hooks/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      '@cucumber/pretty-formatter'
    ],
    tags: '@smoke',
  }
};
