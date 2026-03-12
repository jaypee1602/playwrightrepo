/**
 * Cucumber Configuration
 * Main configuration for running Playwright tests with Cucumber/BDD
 */

const { debug } = require("console");
// Load environment variables before anything else
require('dotenv/config');

module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: [
      'tests/support/custom-world.ts',
      'tests/step_definitions/**/*.ts',
      'tests/support/hooks/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    timeout: 60000, // 60 seconds for each step
    dryRun: false,
    parallel: 1,
    retry: 1,
    debug: true
  },
  smoke: {
    paths: ['tests/features/**/*.feature'],
    require: [
      'tests/support/custom-world.ts',
      'tests/step_definitions/**/*.ts',
      'tests/support/hooks/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar'
    ],
    tags: '@smoke',
  }
};
