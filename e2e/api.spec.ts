import { expect, test } from "@playwright/test";

test("the API lists the exams as JSON for any client", async ({ request }) => {
  const response = await request.get("/api/provas");
  expect(response.status()).toBe(200);
  expect(response.headers()["access-control-allow-origin"]).toBe("*");
  const body = await response.json();
  expect(body.exams.map((exam: { slug: string }) => exam.slug)).toContain("fuvest");
});

test("the API returns the details of one exam", async ({ request }) => {
  const body = await (await request.get("/api/provas/fuvest")).json();
  expect(body.exam.slug).toBe("fuvest");
  expect(Array.isArray(body.events)).toBe(true);
});

test("the API answers 404 for an unknown exam", async ({ request }) => {
  const response = await request.get("/api/provas/prova-que-nao-existe");
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: "Exam not found." });
});
