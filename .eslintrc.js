module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
    'cypress/globals': true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:jsx-a11y/recommended',
    'plugin:import/errors',
    'plugin:import/warnings',
    'plugin:react-hooks/recommended',
    'prettier', // Ensures Prettier rules are integrated
    'plugin:cypress/recommended',
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: ['react', 'jsx-a11y', 'import', 'prettier', 'cypress'],
  rules: {
    // Prettier plugin rules
    'prettier/prettier': ['error', { endOfLine: 'auto' }],

    // Basic Best Practices
    'react/prop-types': 'off', // Disable prop-types as we're using TypeScript
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    'import/no-unresolved': 'off', // Disable unresolved import check for Webpack alias paths

    // Accessibility and Formatting
    'jsx-a11y/anchor-is-valid': 'warn', // Warn if <a> tags are used incorrectly
    'jsx-a11y/no-static-element-interactions': 'off',

    // React Hooks Rules
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
