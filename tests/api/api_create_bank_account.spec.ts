// tests/learning/api/api_create_bank_account.spec.ts
import { test, expect } from "@playwright/test";

test("API - Create bank account for user (FE login + BE create)", async ({
  page,
}) => {
  const username = "petra_milanowski_92";
  const password = "test123";

  await page.goto("https://tegb-frontend-88542200c6db.herokuapp.com/");
  await page.locator('[data-testid="username-input"]').fill(username);
  await page.locator('[data-testid="password-input"]').fill(password);

  const loginResponsePromise = page.waitForResponse((response) => {
    return (
      response.url().includes("/tegb/login") &&
      response.request().method() === "POST"
    );
  });

  await page.locator('[data-testid="submit-button"]').click();
  const loginResponse = await loginResponsePromise;

  expect(loginResponse.status()).toBe(201);

  const loginResponseBody = await loginResponse.json();
  expect(loginResponseBody).toHaveProperty("access_token");

  const token = loginResponseBody.access_token;

  const createAccountResponse = await page.request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/tegb/accounts/create",
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      data: {
        startBalance: 10000,
        type: "Test",
      },
    }
  );

  expect(createAccountResponse.status()).toBe(201);

  const createAccountBody = await createAccountResponse.json();

  expect(createAccountBody).toMatchObject({
    accountType: "Test",
    balance: 10000,
    status: "Active",
  });

  expect(createAccountBody.accountId).toBeDefined();
  expect(createAccountBody.accountNumber).toBeDefined();
  expect(createAccountBody.userId).toBeDefined();

  console.log("Created bank account:", createAccountBody);
});
