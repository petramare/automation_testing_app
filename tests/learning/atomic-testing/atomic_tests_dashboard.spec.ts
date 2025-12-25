import { test, expect } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";
import { DashboardPage } from "../../../src/pages/pmtool/dashboard_page.ts";

test.describe("Atomic Tests: Dashboard", () => {
  let dashboard: DashboardPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    dashboard = await loginPage.login("Beruska12", "Test123!");
  });

  test("Header", async () => {
    await test.step("Logo & title", async () => {
      await expect.soft(dashboard.headerLogo).toBeVisible();
      await expect.soft(dashboard.logoutButton).toBeVisible();
      await expect.soft(dashboard.headerTitle).toBeVisible();
      await expect.soft(dashboard.headerTitle).toHaveText("TEG#B Dashboard");
    });
  });

  test("Left Menu", async () => {
    await test.step("Menu items", async () => {
      await expect.soft(dashboard.menuAccounts).toBeVisible();
      await expect.soft(dashboard.menuAccounts).toHaveText("Účty");

      await expect.soft(dashboard.menuHome).toBeVisible();
      await expect.soft(dashboard.menuHome).toHaveText("Domů");

      await expect.soft(dashboard.menuSupport).toBeVisible();
      await expect.soft(dashboard.menuSupport).toHaveText("Podpora");

      await expect.soft(dashboard.menuTransactions).toBeVisible();
      await expect.soft(dashboard.menuTransactions).toHaveText("Transakce");
    });
  });

  test("Dashboard Content", async () => {
    await test.step("Accounts section", async () => {
      await expect.soft(dashboard.accountsHeader).toBeVisible();
      await expect.soft(dashboard.accountsHeader).toHaveText("Účty");
    });

    await test.step("Profile section", async () => {
      await expect.soft(dashboard.profileHeader).toBeVisible();
      await expect.soft(dashboard.profileHeader).toHaveText("Detaily Profilu");
    });
  });
});
