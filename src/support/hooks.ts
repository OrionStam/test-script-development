import {
  Before,
  After,
  BeforeStep,
  AfterStep,
  Status,
  setDefaultTimeout
} from '@cucumber/cucumber';

import { request } from '@playwright/test';
import { CustomWorld } from './world';
import { config } from './config';
import { LoginPage } from '../pages/LoginPage';
import { ObjectsApi } from '../api/ObjectsApi';

import {
  getBrowserType,
  attachFailureScreenshot
} from './helpers';

setDefaultTimeout(30 * 1000);

Before(async function (this: CustomWorld, scenario) {
  const tags = scenario.pickle.tags.map(tag => tag.name);
  const isUiScenario = tags.includes('@ui');
  const isApiScenario = tags.includes('@api');
  if (isUiScenario) {
    const browserType = getBrowserType();
    this.browser = await browserType.launch({
      headless: config.headless
    });
    this.context = await this.browser.newContext({
      baseURL: config.baseUrl
    });
    this.page = await this.context.newPage();
    this.loginPage = new LoginPage(this.page);
  }

  if (isApiScenario) {
    this.apiRequest = await request.newContext({
      baseURL: config.apiBaseUrl,
      timeout: 30000,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        ...(config.apiKey ? { 'x-api-key': config.apiKey } : {})
      }
    });
    this.objectsApi = new ObjectsApi(this.apiRequest);
  }
});

BeforeStep(async function (this: CustomWorld, step) {
  console.log(`Running step: ${step.pickleStep.text}`);
});

AfterStep(async function (this: CustomWorld, step) {
  const status = step.result?.status || 'UNKNOWN';
    console.log(`Step ${step.pickleStep.text} has ${status}`);
});

After(async function (this: CustomWorld, scenario) {
  try {
    //in failed scenario create a screenshot
    if (scenario.result?.status === Status.FAILED && this.page) {
      await attachFailureScreenshot(this, scenario.pickle.name);
    }
  } finally {
    await cleanup(this);
  }
});

async function cleanup(world: CustomWorld) {
  await world.page?.close();
  await world.apiRequest?.dispose();
  await world.context?.close();
  await world.browser?.close();
}