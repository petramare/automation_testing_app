import { expect, Page } from "@playwright/test";

export class AccountPage {
  constructor(private page: Page) {}

  async balanceHaveText(expectedBalance: string) {
    await expect(
      this.page.locator("[data-testid='account-balance']")
    ).toHaveText(expectedBalance);
  }
}
