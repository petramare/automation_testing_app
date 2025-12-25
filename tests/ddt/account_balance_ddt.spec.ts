import { test } from "@playwright/test";
import balances from "../../assets/ddt/account_balances.json";
import { BankApi } from "../../src/api/bank_api";
import { LoginPage } from "../../src/pages/pmtool/login_page";
import { AccountPage } from "../../src/pages/pmtool/account_page";
import { AuthApi } from "../api/auth_api.ts";

function formatBalance(balance: number): string {
  return `${balance.toFixed(2)} Kč`;
}

test.describe("DDT – Account balances", () => {
  balances.forEach((data, index) => {
    test(`${index + 1} DDT: ${data.description}`, async ({ page, request }) => {
      const bankApi = new BankApi(request);

      // 1️⃣ vytvoření nového uživatele
      const user = await bankApi.createUser();

      // 2️⃣ login nového uživatele → token
      const authApi = new AuthApi(request);
      const token = await authApi.login(user.username, user.password);

      // 3️⃣ vytvoření účtu se zůstatkem
      await bankApi.createAccount(token, data.balance);

      // 4️⃣ login na FE
      const loginPage = new LoginPage(page);
      await loginPage.open();
      await loginPage.login(user.username, user.password);

      // počkej, až se zobrazí dashboard (účty)
      await page.waitForURL(/dashboard/);
      await page
        .locator("[data-testid='account-balance']")
        .waitFor({ state: "visible" });

      // 5️⃣ kontrola zůstatku
      const accountPage = new AccountPage(page);
      await accountPage.balanceHaveText(formatBalance(data.balance));
    });
  });
});
