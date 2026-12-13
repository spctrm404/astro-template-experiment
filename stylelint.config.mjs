/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-recess-order'],
  overrides: [{ files: ['**/*.astro'], customSyntax: 'postcss-html' }],
};
