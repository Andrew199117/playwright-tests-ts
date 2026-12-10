import { test, expect } from "@playwright/test";

test("Login as problem_user", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/v1/");

  await page.locator("#user-name").fill("problem_user");

  await page.locator("#password").fill("secret_sauce");

  await page.locator("#login-button").click();

  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({
    path: "problem-user-state.json",
  });
});
