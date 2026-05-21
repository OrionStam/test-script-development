import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../../support/world';

Given('I navigate to the login page', async function (this: CustomWorld) {
  await this.loginPage.open();
});

Given('Login page is displayed', async function (this: CustomWorld) {
  await this.loginPage.loginLoaded();
});

When(
  'I login with a user',
  async function (this: CustomWorld, dataTable: DataTable) {
    const credentials = dataTable.hashes()[0];

    await this.loginPage.login(
      credentials.username,
      credentials.password
    );
  }
);

When(
  'I click the login button',
  async function (this: CustomWorld) {
    await this.loginPage.buttonSubmit();
  }
)

Then('I should see the dashboard page', async function (this: CustomWorld) {
  await this.loginPage.expectLoginSuccess();
});

Then('I should see an invalid username error', async function (this: CustomWorld) {
  await this.loginPage.expectInvalidUsernameError();
});

Then('I should see an invalid password error', async function (this: CustomWorld) {
  await this.loginPage.expectInvalidPasswordError();
});