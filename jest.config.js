const jestPresetAngularSerializers = require('jest-preset-angular/build/serializers')
const esModules = ['@stomp', 'jest-preset-angular'].join('|');

module.exports = {
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],
  globals: {
    env: {
      BASE_URL: 'http://localhost:2368',
      API_VERSION: 'api/v1',
      API_URL: `http://localhost:2368/api/v1`
    }
  },
  transform: {
    '^.+\\.(ts|js|mjs|html|svg)$': ['jest-preset-angular', {
      tsconfig: '<rootDir>/tsconfig.spec.json',
      stringifyContentPathRegex: '\\.html$',
      astTransformers: [
        'jest-preset-angular/build/InlineFilesTransformer',
        'jest-preset-angular/build/StripStylesTransformer'
      ],
    }],
  },
  testEnvironment: 'jest-environment-jsdom',
  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
  coveragePathIgnorePatterns: ['/node_modules/', '/modules/*.*/'],
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
    '^@app/(.*)$': '<rootDir>/src/app/$1',
    '^assets/(.*)$': '<rootDir>/src/assets/$1',
    '^environments/(.*)$': '<rootDir>/src/environments/$1',
    '@teal-ui': '<rootDir>/projects/teal-ui/src/public-api',
    "^lodash-es$": "lodash",
    'chart.js': '<rootDir>node_modules/chart.js/dist/chart.mjs'
  },
  resolver: 'jest-preset-angular/build/resolvers/ng-jest-resolver.js',
  transformIgnorePatterns: ['node_modules/(?!.*.mjs$)', '/!node_modules\\/lodash-es/'],
  modulePathIgnorePatterns: ['dist'],
  preset: "jest-preset-angular",
  snapshotSerializers: jestPresetAngularSerializers
};
