import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) { }

  private usernameInput = this.page.locator('#username');
  private passwordInput = this.page.locator('#password');
  private loginButton = this.page.locator('#submit');
  private successTitle = this.page.locator('h1.post-title');
  private errorMessage = this.page.locator('#error');
  private logoutButton = this.page.locator('a[href*="practice-test-login"]');

  async open() {
    await this.page.goto('/practice-test-login/');
  }

  async loginLoaded() {
       await expect(this.loginButton).toBeVisible();

  }

  async login(username: string, password: string) {
    await expect(this.loginButton).toBeVisible();
    await expect(this.loginButton).toBeEnabled();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async buttonSubmit() {
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }


  async expectLoginSuccess() {
    await expect(this.successTitle).toBeVisible();
    await expect(this.successTitle).toHaveText('Logged In Successfully');
    await expect(this.logoutButton).toBeVisible();
  }

  async expectInvalidUsernameError() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText('Your username is invalid!');
  }

  async expectInvalidPasswordError() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText('Your password is invalid!');
  }
}