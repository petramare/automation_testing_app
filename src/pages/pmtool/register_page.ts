// src/pages/pmtool/register_page.ts
import { Locator, Page } from "@playwright/test";

export class RegisterPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;
  readonly backToLoginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator("input[data-testid='username-input']");
    this.passwordInput = page.locator("input[data-testid='password-input']");
    this.emailInput = page.locator("input[data-testid='email-input']");

    // buttons
    this.submitButton = page.locator("button[data-testid='submit-button']");
    this.backToLoginButton = page.locator("button.link-button");
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async clickRegister() {
    await this.submitButton.click();
  }

  async clickBackToLogin() {
    await this.backToLoginButton.click();
  }

  async register(username: string, password: string, email: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.fillEmail(email);
    await this.clickRegister();
  }
}
