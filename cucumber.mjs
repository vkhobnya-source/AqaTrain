/** @type {import('@cucumber/cucumber').IConfiguration} */
export default {
  require: ['features/support/**/*.ts', 'features/steps/**/*.ts'],
  requireModule: ['tsx/cjs'],
  format: ['progress', 'allure-cucumberjs/reporter'],
  paths: ['features/**/*.feature'],
  parallel: 1,
};
