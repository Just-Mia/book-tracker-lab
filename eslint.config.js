import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import ts from 'typescript-eslint';

const layers = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'];

const fsd = layers.map((layer, i) => {
  const forbidden = layers.slice(layer === 'shared' || layer === 'app' ? i + 1 : i);
  const group = forbidden.flatMap((l) => [`@/${l}`, `@/${l}/**`]);
  return {
    files: [`src/${layer}/**/*.{ts,vue}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...(group.length ? [{ group, message: `FSD: ${layer} ` }] : []),
            {
              regex: '^@/(entities|features|widgets|pages)/[^/]+/.+',
              message: 'FSD',
            },
            { regex: '^\\.\\./\\.\\./', message: 'FSD' },
          ],
        },
      ],
    },
  };
});

export default ts.config(
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  ...ts.configs.strict,
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.{ts,vue}'],
    languageOptions: { globals: globals.browser, parserOptions: { parser: ts.parser } },
    rules: { '@typescript-eslint/no-explicit-any': 'error', 'no-undef': 'off' },
  },
  ...fsd,
  prettier,
);
