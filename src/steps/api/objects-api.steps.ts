import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../support/world';
import { saveApiResponse } from '../../utils/api-response-writer';
import { config } from '../../support/config';
import fs from 'fs-extra';

Given(
  'I create a new object',
  async function (this: CustomWorld, dataTable: DataTable) {
    const objectData = dataTable.hashes()[0];
    this.requestBody = buildBodyFromDataTableRow(objectData);
    this.response = await this.objectsApi.createObject(
      config.collectionName,
      this.requestBody
    );
    this.responseBody = await parseResponseBody(this.response);
    await saveApiResponse('create-object-response', this.responseBody);
    if (this.response.status() !== 200) {
      throw new Error(
        `Create object failed.
          Status: ${this.response.status()}
          Response body:
            ${typeof this.responseBody === 'string'
           ? this.responseBody
             : JSON.stringify(this.responseBody, null, 2)}`
         );
    }
    console.log("API Response:", JSON.stringify(this.responseBody, null, 2));
    expect(this.responseBody.id).toBeTruthy();
    this.createdObjectId = this.responseBody.id;
  }
);

Then(
  'I store the created object id from the response',
  async function (this: CustomWorld) {
    expect(this.responseBody.id).toBeTruthy();
    this.createdObjectId = this.responseBody.id;
    await fs.ensureDir('reports/api-responses');
    await fs.writeJson(
      'reports/api-responses/created-object-id.json',
      { id: this.createdObjectId },
      { spaces: 2 }
    );
  }
);

When(
  'I update the created object',
  async function (this: CustomWorld, dataTable: DataTable) {
    expect(this.createdObjectId).toBeTruthy();
    const updateData = dataTable.hashes()[0];
    const updateBody = buildBodyFromDataTableRow(updateData);
    const updatedBody = {
      ...this.requestBody,
      ...updateBody,
      data: {
        ...this.requestBody.data,
        ...updateBody.data
      }
    };
    
    this.response = await this.objectsApi.updateObject(
      config.collectionName,
      this.createdObjectId,
      updatedBody
    );
    this.responseBody = await parseResponseBody(this.response);
    this.requestBody = updatedBody;
    console.log("API Response:", JSON.stringify(this.responseBody, null, 2));
    await saveApiResponse('update-object-response', this.responseBody);
  }
);

Then(
  'the API response object should contain',
  async function (this: CustomWorld, dataTable: DataTable) {
    const expectedData = dataTable.hashes()[0];
    for (const [path, expectedValue] of Object.entries(expectedData)) {
      const actualValue = getValueByPath(this.responseBody, path);
      expect(String(actualValue)).toBe(String(expectedValue));
    }
  }
);

function getValueByPath(object: any, path: string) {
  return path.split('.').reduce((currentValue, key) => {
    return currentValue?.[key];
  }, object);
}

When(
  'I delete the created object',
  async function (this: CustomWorld) {
    expect(this.createdObjectId).toBeTruthy();
    this.response = await this.objectsApi.deleteObject(
      config.collectionName,
      this.createdObjectId
    );
    this.responseBody = await parseResponseBody(this.response);
    await saveApiResponse('delete-object-response', this.responseBody);
   console.log("API Delete Response:", JSON.stringify(this.responseBody, null, 2));

  }
);
Then(
  'the delete response message should contain the created object id',
  async function (this: CustomWorld) {
    expect(this.createdObjectId).toBeTruthy();
    const expectedMessage = `Object with id = ${this.createdObjectId} has been deleted.`;
    expect(this.responseBody.message).toBe(expectedMessage);
  }
);

function buildBodyFromDataTableRow(row: Record<string, string>) {
  const body: any = {};
  for (const [path, value] of Object.entries(row)) {
    setValueByPath(body, path, normalizeValue(value));
  }
  return body;
}

function setValueByPath(object: any, path: string, value: unknown) {
  const keys = path.split('.');
  let current = object;
  keys.forEach((key, index) => {
    const isLastKey = index === keys.length - 1;
    if (isLastKey) {
      current[key] = value;
    } else {
      current[key] = current[key] || {};
      current = current[key];
    }
  });
}

Then(
  'the API response status should be {int}',
  async function (this: CustomWorld, expectedStatus: number) {
    const actualStatus = this.response.status();
    console.log(`Expected status: ${expectedStatus}`);
    console.log(`Actual status: ${actualStatus}`);
    expect(actualStatus).toBe(expectedStatus);
  }
);

function normalizeValue(value: string) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  const numericValue = Number(value);
  if (!Number.isNaN(numericValue) && value.trim() !== '') {
    return numericValue;
  }
  return value;
}

async function parseResponseBody(response: any) {
  const contentType = response.headers()['content-type'] || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  return await response.text();
}