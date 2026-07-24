module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  rules: {
    'react/prop-types': 'off',       // We're not using TypeScript prop types
    'no-unused-vars': 'warn',         // Warn but don't fail on unused vars
    'no-console': 'warn',             // Remind us to remove console.logs
    'react-hooks/exhaustive-deps': 'warn',
  },
}