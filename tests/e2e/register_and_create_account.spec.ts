import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { LoginPage } from "../../src/pages/pmtool/login_page";
import { RegisterPage } from "../../src/pages/pmtool/register_page";
import { AccountsApi } from "../api/accounts_api.ts";
import { AuthApi } from "../api/auth_api.ts";

test("E2E – register user and create bank account", async ({
  page,
  request,
}) => {
  const username = `${faker.internet.username()}_${Date.now()}`;
  const password = "Test123!";
  const email = faker.internet.email();

  // FE registration
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.open();
  await loginPage.clickRegister();
  await registerPage.register(username, password, email);

  await expect(loginPage.usernameInput).toBeVisible();

  // API login
  const authApi = new AuthApi(request);
  const token = await authApi.login(username, password);

  expect(token).toBeTruthy();

  // API create account
  const accountsApi = new AccountsApi(request);
  const account = await accountsApi.createAccount(token);

  expect(account.balance).toBe(10000);
  expect(account.accountType).toBe("Test");
  expect(account.status).toBe("Active");
  expect(account.accountId).toBeDefined();
});
