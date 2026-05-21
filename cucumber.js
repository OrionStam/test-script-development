module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/support/world.ts',
      'src/support/hooks.ts',
      'src/steps/api/*.ts',
      'src/steps/ui/*.*.ts'
    ],
    paths: ['features/api/*.feature',
      'features/ui/*.feature'
    ],
    format: [
      'progress',
      'json:reports/json/cucumber-report.json'
    ],
    publishQuiet: true
  }
};