import { test, expect } from "@playwright/test";

test("Token", async ({ request }) => {
  const token = "abc123";
  const response = await request.get("https://httpbin.org/anything", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.headers.Authorization).toBe(`Bearer ${token}`);
});
