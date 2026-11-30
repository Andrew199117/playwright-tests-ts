import { test, expect } from "@playwright/test";

test("GET post/1 by id", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1"
  );
  expect(response.status()).toBe(200);
  const post = await response.json();
  expect(post.id).toBe(1);
  expect(post.userId).toBe(1);
  expect(post.title).toBeTruthy();
  expect(post.body).toBeTruthy();
});

test("POST create a new post", async ({ request }) => {
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: {
        title: "Test",
        body: "Test body",
        userId: 1,
      },
    }
  );
  expect(response.status()).toBe(201);
  const post = await response.json();
  expect(post.id).toEqual(expect.any(Number));
  expect(post.title).toBe("Test");
  expect(post.body).toBe("Test body");
  expect(post.userId).toBe(1);
});

test("PATCH update title", async ({ request }) => {
  const response = await request.patch(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      data: {
        title: "Update title",
      },
    }
  );

  expect(response.status()).toBe(200);
  const post = await response.json();
  expect(post.title).toBe("Update title");
  expect(post.id).toBe(1);
});

test("GET all posts", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts"
  );

  expect(response.status()).toBe(200);

  const posts = await response.json();

  expect(Array.isArray(posts)).toBe(true);
  expect(posts.length).toBeGreaterThan(0);

  for (const post of posts) {
    expect(post).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      })
    );
  }
});
