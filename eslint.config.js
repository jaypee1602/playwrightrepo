// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = tseslint.config(
  {
    ignores: [
      'node_modules',
      'dist',
      'cypress',
      '**/environments/',
      'src/polyfills.ts',
      'src/setup-jest.ts',
      'src/app/shared/models/openapi.ts',
      'projects/teal-ui',
      'src/app/shared/graphql.generated.ts'
    ],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // forced to warn to prevent breaking changes when upgrading to eslint 9
      'no-console': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-empty-function': 'warn',
      '@angular-eslint/component-class-suffix': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      // new rules
      '@angular-eslint/directive-selector': [
        'warn',
        {
          type: 'attribute',
          prefix: '', // do not use prefix because [...] is being used for directives and fixing it will break the code
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'warn',
        {
          type: 'element',
          prefix: 'do',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      // forced to warn to prevent breaking changes when upgrading to eslint 9
      '@angular-eslint/template/label-has-associated-control': 'off',
    },
  },
  eslintPluginPrettierRecommended,
);
