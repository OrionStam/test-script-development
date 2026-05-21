import dotenv from 'dotenv';

dotenv.config();
export const config = {
  baseUrl: process.env.BASE_URL || 'https://practicetestautomation.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.restful-api.dev',
  browser: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS !== 'false',
  testEnv: process.env.TEST_ENV || 'local',
  username: process.env.USERNAME || '',
  password: process.env.PASSWORD || '',
  apiKey: process.env.API_KEY || '',
  collectionName: process.env.COLLECTION_NAME || 'products'
};