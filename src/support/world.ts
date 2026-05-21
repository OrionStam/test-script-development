import { setWorldConstructor, World } from '@cucumber/cucumber';
import {
  Browser,
  BrowserContext,
  Page,
  APIRequestContext,
  APIResponse
} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ObjectsApi } from '../api/ObjectsApi';

export class CustomWorld extends World {
 browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  apiRequest!: APIRequestContext;
  objectsApi!: ObjectsApi;
  response!: APIResponse;
  responseBody: any;
  createdObjectId!: string;
  requestBody: any;
}

setWorldConstructor(CustomWorld);