const reporter = require('multiple-cucumber-html-reporter');

import { config } from '../support/config';

reporter.generate({
  jsonDir: 'reports/json',
  reportPath: 'reports/html',
  reportName: 'UI and API BDD Testing Framework',
  pageTitle: 'Automation Test Report',
  displayDuration: true,
  metadata: {
    browser: {
      name: config.browser,
      version: 'latest'
    },
    device: 'Local test machine',
    platform: {
      name: process.platform
    }
  },
  customData: {
    title: 'Execution Info',
    data: [
      { label: 'Project', value: 'UI and API BDD Testing Framework' },
      { label: 'Environment', value: config.testEnv },
      { label: 'Execution Time', value: new Date().toISOString() }
    ]
  }
});