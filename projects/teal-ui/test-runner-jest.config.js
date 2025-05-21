import { getJestConfig } from '@storybook/test-runner';
import path from 'path';

const defaultConfig = getJestConfig();

const config = {
  ...defaultConfig,
  testTimeout: 60000,
  snapshotSerializers: [
    path.join(__dirname, './snapshot-serializer.js'),
    ...defaultConfig.snapshotSerializers,
  ],
};

export default config;
