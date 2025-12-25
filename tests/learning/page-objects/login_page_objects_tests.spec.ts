// tests/learning/page-objects/login_page_objects_tests.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page";
import { DashboardPage } from "../../../src/pages/pmtool/dashboard_page";

test("Page Objects - User can log in", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.open();
  await loginPage.login("petra_milanowski_92", "test123");

  await dashboardPage.expectDashboardVisible();
});
