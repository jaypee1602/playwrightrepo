const jestPresetAngularSerializers = require('jest-preset-angular/build/serializers')

module.exports = {
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],
  globals: {
    'ts-jest': {
      tsConfig: '<rootDir>/tsconfig.spec.json',
      stringifyContentPathRegex: '\\.html$',
      astTransformers: [
        'jest-preset-angular/build/InlineFilesTransformer',
        'jest-preset-angular/build/StripStylesTransformer'
      ],
    },
    env: {
      BASE_URL: 'http://localhost:2368',
      API_VERSION: 'api/v1',
      API_URL: `http://localhost:2368/api/v1`
    }
  },
  transform: {
    '^.+\\.(ts|js|html)$': 'ts-jest',
  },
  testEnvironment: 'jest-environment-jsdom-fourteen',
  moduleFileExtensions: ['ts', 'html', 'js', 'json'],
  coveragePathIgnorePatterns: ['/node_modules/', '/modules/*.*/'],
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^assets/(.*)$': '<rootDir>/src/assets/$1',
    '^environments/(.*)$': '<rootDir>/src/environments/$1',
    '@teal-ui': '<rootDir>/projects/teal-ui/src/public-api'
  },
  transformIgnorePatterns: ['node_modules/(?!@ngrx)'],
  modulePathIgnorePatterns: ['dist'],
  preset: "jest-preset-angular",
  snapshotSerializers: jestPresetAngularSerializers
};
