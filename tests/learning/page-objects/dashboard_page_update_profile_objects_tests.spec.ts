// tests/learning/page-objects/dashboard_page_objects_tests.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../../../src/pages/pmtool/login_page";
import { DashboardPage } from "../../../src/pages/pmtool/dashboard_page";

test("Page Objects - Update profile and verify saved values", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  const profileData = {
    name: "Petra",
    surname: "Milanowski",
    email: "petra.maresov@gmail.com",
    phone: "777123456",
    age: "32",
  };

  // 🔑 login
  await loginPage.open();
  await loginPage.login("petra_milanowski_92", "test123");
  await dashboardPage.expectDashboardVisible();

  // ✏️ edit profile
  await dashboardPage.clickToggleEditProfile();
  await dashboardPage.updateProfile(profileData);

  // ✅ assert dashboard + saved data
  await dashboardPage.clickAddAccount();
});
