// // tests/learning/page-objects/register_page_objects_tests.spec.ts
// import { test } from "@playwright/test";
// import { LoginPage } from "../../../src/pages/pmtool/login_page.ts";
// import { RegisterPage } from "../../../src/pages/pmtool/register_page.ts";

// test("Page Objects - Registration (step by step)", async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   const registerPage = new RegisterPage(page);

//   await loginPage.open();
//   await loginPage.clickRegister();

//   await registerPage.fillUsername("petra_milanowski_92");
//   await registerPage.fillPassword("test123");
//   await registerPage.fillEmail("petra.maresov@gmail.com");
//   await registerPage.clickRegister();
// });
