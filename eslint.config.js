import recommendedIncremental from 'eslint-config-agent/recommended-incremental'
import plugin from './src/index.js'

export default [
  ...recommendedIncremental,
  {
    files: ['src/rules/examples/**/*.js'],
    plugins: {
      'local-single-export': plugin
    },
    rules: {
      'local-single-export/single-export': 'error'
    }
  },
  {
    files: ['src/**/*.js'],
    ignores: ['src/rules/examples/**/*.js'],
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }]
    }
  }
]