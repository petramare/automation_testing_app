import { test, expect } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";

test.describe("Visual Tests", () => {
  test("Visual Test - User Profile", async ({ page }) => {
    // 1️⃣ přihlášení existujícího uživatele
    const loginPage = new LoginPage(page);
    await loginPage.open();
    const dashboardPage = await loginPage.login("Beruska12", "Test123!");
    await dashboardPage.expectDashboardVisible();
    // 4️⃣ screenshot profilové sekce
    const profileSection = page.locator("[data-testid='account-summary']");
    await expect(profileSection).toBeVisible();
    await expect(profileSection).toHaveScreenshot("profile_section.png", {
      maxDiffPixelRatio: 0.2,
    });
  });
});
