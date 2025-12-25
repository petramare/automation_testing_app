// tests/learning/page-objects/register_page_objects_tests.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../../src/pages/pmtool/login_page.ts";
import { RegisterPage } from "../../src/pages/pmtool/register_page.ts";

test("Page Objects - Registration (step by step)", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.open();
  await loginPage.clickRegister();

  await registerPage.fillUsername("Beruska121233");
  await registerPage.fillPassword("Test123!");
  await registerPage.fillEmail("petraFFDFDS@gmail.com");
  await registerPage.clickRegister();
});
