// pages/loginPage.ts
import { Page, Locator } from '@playwright/test';


export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username or email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });

    // Adjust selector to whatever Keycloak error message shows
    this.errorMessage = page.locator('.kc-feedback-text');
  }

  async goto() {
    await this.page.goto(process.env.AUTH_URL || 'https://stag.do24.eu');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}