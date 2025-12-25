// src/pages/pmtool/dashboard_page.ts
import { Locator, Page, expect } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;

  // buttons
  readonly toggleEditProfileButton: Locator;
  readonly saveChangesButton: Locator;
  readonly addAccountButton: Locator;

  // edit inputs
  readonly nameInput: Locator;
  readonly surnameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly ageInput: Locator;

  // read-only values (after save)
  readonly nameValue: Locator;
  readonly surnameValue: Locator;
  readonly emailValue: Locator;
  readonly phoneValue: Locator;
  readonly ageValue: Locator;

  // Header
  readonly headerLogo: Locator;
  readonly headerTitle: Locator;
  readonly logoutButton: Locator;

  // Left menu
  readonly menuHome: Locator;
  readonly menuAccounts: Locator;
  readonly menuTransactions: Locator;
  readonly menuSupport: Locator;

  // Content
  readonly accountsHeader: Locator;
  readonly profileHeader: Locator;

  constructor(page: Page) {
    this.page = page;

    // buttons
    this.toggleEditProfileButton = page.locator(
      "button[data-testid='toggle-edit-profile-button']"
    );

    this.saveChangesButton = page.locator(
      "button[data-testid='save-changes-button']"
    );

    this.addAccountButton = page.locator(
      "button[data-testid='add-account-button']"
    );

    // edit mode inputs
    this.nameInput = page.locator("input[data-testid='chage-name-input']");
    this.surnameInput = page.locator(
      "input[data-testid='chage-surname-input']"
    );
    this.emailInput = page.locator("input[data-testid='chage-email-input']");
    this.phoneInput = page.locator("input[data-testid='chage-phone-input']");
    this.ageInput = page.locator("input[data-testid='chage-age-input']");

    // view mode values
    this.nameValue = page.locator("[data-testid='name']");
    this.surnameValue = page.locator("[data-testid='surname']");
    this.emailValue = page.locator("[data-testid='email']");
    this.phoneValue = page.locator("[data-testid='phone']");
    this.ageValue = page.locator("[data-testid='age']");

    // Header
    this.headerLogo = page.locator("[data-testid='logo-img']");
    this.headerTitle = page.locator("[data-testid='app-title']");
    this.logoutButton = page.locator("[data-testid='logout-button']");

    // Left menu
    this.menuHome = page.locator("aside.dashboard-sidebar li:has-text('Domů')");
    this.menuAccounts = page.locator(
      "aside.dashboard-sidebar li:has-text('Účty')"
    );
    this.menuTransactions = page.locator(
      "aside.dashboard-sidebar li:has-text('Transakce')"
    );
    this.menuSupport = page.locator(
      "aside.dashboard-sidebar li:has-text('Podpora')"
    );

    // Content
    this.accountsHeader = page.locator("[data-testid='accounts-title']");
    this.profileHeader = page.locator("[data-testid='profile-details-title']");
  }

  async expectDashboardVisible() {
    await expect(this.toggleEditProfileButton).toBeVisible();
  }

  async clickToggleEditProfile() {
    await this.toggleEditProfileButton.click();
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillSurname(surname: string) {
    await this.surnameInput.fill(surname);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string) {
    await this.phoneInput.fill(phone);
  }

  async fillAge(age: string) {
    await this.ageInput.fill(age);
  }

  async clickSaveChanges() {
    await this.saveChangesButton.click();

    // ✅ edit mode is closed
    await expect(this.nameInput).toBeHidden();
    await expect(this.surnameInput).toBeHidden();
    await expect(this.emailInput).toBeHidden();
    await expect(this.phoneInput).toBeHidden();
    await expect(this.ageInput).toBeHidden();

    // ✅ dashboard controls are visible again
    await expect(this.toggleEditProfileButton).toBeVisible();
    await expect(this.addAccountButton).toBeVisible();
  }

  async clickAddAccount() {
    await this.addAccountButton.click();
  }

  async updateProfile(data: {
    name: string;
    surname: string;
    email: string;
    phone: string;
    age: string;
  }) {
    await this.fillName(data.name);
    await this.fillSurname(data.surname);
    await this.fillEmail(data.email);
    await this.fillPhone(data.phone);
    await this.fillAge(data.age);
    await this.clickSaveChanges();
  }

  async expectProfileData(data: {
    name: string;
    surname: string;
    email: string;
    phone: string;
    age: string;
  }) {
    await expect(this.nameValue).toHaveText(data.name);
    await expect(this.surnameValue).toHaveText(data.surname);
    await expect(this.emailValue).toHaveText(data.email);
    await expect(this.phoneValue).toHaveText(data.phone);
    await expect(this.ageValue).toHaveText(data.age);
  }

  async expectAccountVisible(data: { type: string; balance: string }) {
    await expect(this.accountsHeader).toBeVisible();
    await expect(this.page.locator(`text=${data.type}`)).toBeVisible();
    await expect(this.page.locator(`text=${data.balance}`)).toBeVisible();
  }

  // 🔹 logout
  async logout() {
    await this.logoutButton.click();
  }
}
