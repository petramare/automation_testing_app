import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { LoginPage } from "../../src/pages/pmtool/login_page";
import { RegisterPage } from "../../src/pages/pmtool/register_page";
//import { DashboardPage } from "../../src/pages/pmtool/dashboard_page";
import { AccountsApi } from "../api/accounts_api";
import { AuthApi } from "../api/auth_api";

test("E2E – full user journey", async ({ page, request }) => {
  const username = `${faker.internet.username()}_${Date.now()}`;
  const password = "Test123!";
  const email = faker.internet.email();

  const profileData = {
    name: "Petra",
    surname: "Milanowski",
    email,
    phone: "777123456",
    age: "32",
  };

  // 1️⃣ REGISTRACE (FE)
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.open();
  await loginPage.clickRegister();
  await registerPage.register(username, password, email);

  // 2️⃣ VYTVOŘENÍ ÚČTU (API)
  const authApi = new AuthApi(request);
  const token = await authApi.login(username, password);

  const accountsApi = new AccountsApi(request);
  await accountsApi.createAccount(token);

  // 3️⃣ LOGIN (FE)
  const dashboardPage = await loginPage.login(username, password);
  await dashboardPage.expectDashboardVisible();

  // 4️⃣ VYPLNĚNÍ PROFILU
  await dashboardPage.clickToggleEditProfile();
  await dashboardPage.updateProfile(profileData);

  // 5️⃣ OVĚŘENÍ PROFILU
  await dashboardPage.expectProfileData(profileData);

  // 6️⃣ OVĚŘENÍ ÚČTU
  await dashboardPage.expectAccountVisible({
    type: "Test",
    balance: "10 000",
  });

  // 7️⃣ LOGOUT
  await dashboardPage.logout();
  await expect(loginPage.usernameInput).toBeVisible();
});
