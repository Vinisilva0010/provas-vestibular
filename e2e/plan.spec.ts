import { expect, test } from "@playwright/test";

test("the study plan splits the weeks the student types", async ({ page }) => {
  await page.goto("/provas/fuvest");
  await page.getByRole("link", { name: "Plano de estudo" }).click();
  await expect(page).toHaveURL(/\/provas\/fuvest\/plano$/);

  await page.getByLabel("Semanas até a prova").fill("10");
  await expect(page.getByText("Semanas 1 a 5")).toBeVisible();
  await expect(page.getByText("Semanas 9 a 10")).toBeVisible();

  await page.getByLabel("Horas de estudo por semana").selectOption("20");
  await expect(page.getByRole("heading", { name: "Horas por matéria, toda semana" })).toBeVisible();
});
