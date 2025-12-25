// src/pages/pmtool/login_page.ts
import { Locator, Page, expect } from "@playwright/test";
import { DashboardPage } from "./dashboard_page";

export class LoginPage {
  readonly page: Page;

  readonly registerButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator("input[data-testid='username-input']");
    this.passwordInput = page.locator("input[data-testid='password-input']");

    this.loginButton = page.locator("button[data-testid='submit-button']");
    this.registerButton = page.locator("button[data-testid='register-button']");

    this.successMessage = page.locator("[data-testid='success-message']");
  }

  async open(): Promise<LoginPage> {
    await this.page.goto("https://tegb-frontend-88542200c6db.herokuapp.com/");
    return this;
  }

  async fillUsername(username: string): Promise<LoginPage> {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillPassword(password: string): Promise<LoginPage> {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLogin(): Promise<DashboardPage> {
    await this.loginButton.click();
    return new DashboardPage(this.page);
  }

  async clickRegister(): Promise<LoginPage> {
    await this.registerButton.click();
    return this;
  }

  async expectRegistrationSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
  }

  async login(username: string, password: string): Promise<DashboardPage> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    return await this.clickLogin();
  }
}
