module.exports = {
  root: true,
  overrides: [
    {
      files: ['*.component.html', '*.container.html'],
      extends: ['plugin:@angular-eslint/template/recommended'],
      rules: {
        'max-len': ['error', { code: 150 }],
        '@angular-eslint/template/no-negated-async': 'off',
      },
    },
    {
      files: ['*.component.ts'],
      extends: ['plugin:@angular-eslint/template/process-inline-templates'],
    },
    {
      files: ['*.ts'],
      parserOptions: {
        project: [
          'tsconfig.*?.json',
          // "e2e/tsconfig.json"
        ],
        createDefaultProgram: true,
      },
      extends: [
        'plugin:@angular-eslint/recommended',
        'plugin:@typescript-eslint/recommended',
        // AirBnB style guide
        'airbnb-base',
        'airbnb-typescript/base',
        // Prettier
        'plugin:prettier/recommended',
      ],
      rules: {
        'max-len': ['error', { code: 140 }],
        'no-template-curly-in-string': 'off',
        'import/prefer-default-export': 'off',
        'no-mixed-operators': 'off',
        'no-underscore-dangle': 'off',
        'no-restricted-globals': 'off',
        'class-methods-use-this': 'off',
        'no-return-assign': 'warn',
        'no-nested-ternary': 'warn',
        '@angular-eslint/component-class-suffix': ['warn', { suffixes: ['Component', 'Container', 'Class'] }],
        '@angular-eslint/no-output-on-prefix': 'warn',
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
        'no-console': ['warn', { allow: ['error'] }],
        '@typescript-eslint/no-explicit-any': 'warn',
      },
    },
  ],
  env: {
    browser: true,
    es2021: true,
  },
};
