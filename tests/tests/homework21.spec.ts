import { test, expect } from "@playwright/test";

// TC-01: Temporarily skipped test
test.skip("Skipped test", async ({ page }) => {
  await page.goto("/inventory.html");
});

// TC-02: Empty cart for problem_user
test("Empty cart on start @problem", async ({ page }) => {
  await page.goto("/inventory.html");

  await expect(page.locator(".app_logo")).toBeVisible();

  await expect(page.locator(".shopping_cart_badge")).toHaveCount(0);

  await page.locator(".shopping_cart_link").click();

  await expect(page.locator(".cart_item")).toHaveCount(0);
});

const pages = [
  { name: "Inventory", url: "/inventory.html" },
  { name: "Cart", url: "/cart.html" },
];

for (const item of pages) {
  test(`Check ${item.name} page`, async ({ page }) => {
    await page.goto(item.url);

    await expect(page).toHaveURL(
      new RegExp(item.url.replace(".", "\\.") + "$")
    );

    await expect(page.locator(".app_logo")).toBeVisible();
  });
}

test("Check Logout", async ({ page }) => {
  await page.goto("/inventory.html");

  await page.locator("#react-burger-menu-btn").click();

  await page.locator("#logout_sidebar_link").click();

  await expect(page).toHaveURL("https://www.saucedemo.com/");

  await expect(page.locator(".login_logo")).toBeVisible();
});
