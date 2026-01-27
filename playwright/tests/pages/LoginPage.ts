import { Page } from '@playwright/test';
import { t } from '../utils/translations';

export class LoginPage {
  constructor(public page: Page) {}

  // Navigate to login page
  async goto() {
    await this.page.setViewportSize({ width: 1600, height: 900 });
    await this.page.goto(process.env.AUTH_URL || 'http://localhost:8080');
  }

  // Login with username + password
  async login(username: string, password: string) {
    if (!username || !password) {
      throw new Error('LoginPage.login() requires username and password!');
    }
    const usernameInput = this.page.getByRole('textbox', { name: t.username });
    await usernameInput.waitFor({ state: 'visible', timeout: 5000 });
    await usernameInput.fill(username);

    const passwordInput = this.page.getByRole('textbox', { name: t.password });
    await passwordInput.waitFor({ state: 'visible', timeout: 5000 });
    await passwordInput.fill(password);

    const signInButton = this.page.getByRole('button', { name: t.signIn });
    await signInButton.waitFor({ state: 'visible', timeout: 5000 });
    await signInButton.click();

    // Wait until dashboard or main page is loaded
    await this.page.waitForLoadState('networkidle');
  }
}
