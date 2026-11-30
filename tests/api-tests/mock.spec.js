import { test, expect } from "@playwright/test";

test("Test mock", async ({ page }) => {
  await page.route(
    "https://demo.playwright.dev/api-mocking/api/v1/fruits",
    async (route) => {
      const fruits = [
        { name: "Tomato", id: 1 },
        { name: "Cucumber", id: 2 },
        { name: "Potato", id: 3 },
      ];

      await route.fulfill({
        status: 200,
        contentType: "application/json",
        json: fruits,
      });
    }
  );

  await page.goto("https://demo.playwright.dev/api-mocking/");

  await expect(page.getByText("Tomato")).toBeVisible();
  await expect(page.getByText("Cucumber")).toBeVisible();
  await expect(page.getByText("Potato")).toBeVisible();
});

test("Test 500 mock", async ({ page }) => {
  await page.route(
    "https://demo.playwright.dev/api-mocking/api/v1/fruits",
    async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        json: {
          message: "Internal server error",
          messageDescription: "Test message description",
        },
      });
    }
  );

  const responsePromise = page.waitForResponse(
    "https://demo.playwright.dev/api-mocking/api/v1/fruits"
  );

  await page.goto("https://demo.playwright.dev/api-mocking/");

  const response = await responsePromise;

  expect(response.status()).toBe(500);
});
