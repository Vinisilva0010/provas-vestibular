import { expect, test } from "@playwright/test";

test("every link of the main navigation opens a page", async ({ request }) => {
  for (const path of ["/provas", "/calendario", "/comparar", "/calculadora", "/fontes"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});

test("compare shows the chosen exam with its facts", async ({ page }) => {
  await page.goto("/comparar");
  const card = page.getByRole("article", { name: "Fuvest" });
  await expect(card).toBeVisible();
  await expect(card.getByText("Taxa")).toBeVisible();
  await page.getByRole("button", { name: "Fuvest", pressed: true }).click();
  await expect(page.getByText("Nenhuma prova escolhida.")).toBeVisible();
});

test("the calculator applies the elimination rules", async ({ page }) => {
  await page.goto("/calculadora");
  await page.getByRole("button", { name: "Fuvest" }).click();
  const field = page.getByLabel(/Acertos na 1ª fase/);
  await field.fill("23");
  await expect(page.getByText("Eliminado pelas regras")).toBeVisible();
  await field.fill("40");
  await expect(page.getByText("Passa pelas regras")).toBeVisible();
});

test("sources list official links", async ({ page }) => {
  await page.goto("/fontes");
  const links = page.locator("main article a[href^='https://']");
  expect(await links.count()).toBeGreaterThan(0);
});
