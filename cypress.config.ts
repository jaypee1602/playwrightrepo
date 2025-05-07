// eslint-disable-next-line import/no-extraneous-dependencies
import { defineConfig } from 'cypress';
import * as fs from 'node:fs';

function getEnvConfigPath(file: string) {
  if (file === null || file === 'development') {
    return 'cypress.env.json';
  }

  return `cypress.env.${file}.json`;
}

function getConfigurationByFile(file) {
  const pathToConfigFile = getEnvConfigPath(file);

  if (!fs.existsSync(pathToConfigFile)) {
    throw new Error(`Missing config file: ${pathToConfigFile}`);
  }

  return JSON.parse(fs.readFileSync(pathToConfigFile).toString());
}

export default defineConfig({
  e2e: {
    experimentalStudio: true,
    setupNodeEvents(on, config) {
      const configFile = config.env.configFile || 'development'; // Default to "development"
      return { ...config, env: getConfigurationByFile(configFile) };
    }
  },
  env: {
    tsconfig: 'tsconfig.cypress.json',
  },
});
