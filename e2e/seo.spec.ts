import { expect, test } from "@playwright/test";

test("serves a sitemap with every exam page", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const body = await response.text();
  expect(body).toContain("/provas/fuvest</loc>");
  expect(body).toContain("/calendario</loc>");
});

test("robots.txt points to the sitemap and hides the style guide", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Sitemap: ");
  expect(body).toContain("Disallow: /estilo");
});

test("pages are sent with security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
});

test("the sitemap also lists the study plans", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  expect(body).toContain("/provas/fuvest/plano</loc>");
});

test("exam pages carry a canonical address, a share image and structured data", async ({ page }) => {
  await page.goto("/provas/fuvest");
  await expect(page).toHaveTitle(/^Fuvest 2027: datas, inscrição, como é a prova e edital/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/provas\/fuvest$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/provas\/fuvest\/opengraph-image/);

  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((text) => {
    const data = JSON.parse(text) as { "@type": string } | { "@type": string }[];
    return (Array.isArray(data) ? data : [data]).map((item) => item["@type"]);
  });
  expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "FAQPage", "Event"]));

  const faq = page.getByRole("region", { name: /Perguntas frequentes sobre a Fuvest 2027/ });
  await expect(faq.getByText("Quando é a prova da Fuvest 2027?")).toBeVisible();
});

test("share images are PNG files", async ({ request }) => {
  for (const path of ["/opengraph-image", "/provas/fuvest/opengraph-image"]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    expect(response.headers()["content-type"]).toBe("image/png");
  }
});

test("llms.txt gives AI assistants a map of the site", async ({ request }) => {
  const short = await request.get("/llms.txt");
  expect(short.headers()["content-type"]).toContain("text/markdown");
  expect(short.headers()["x-robots-tag"]).toBe("noindex");
  const body = await short.text();
  expect(body.startsWith("# Provas para entrar na faculdade")).toBe(true);
  expect(body).toContain("/provas/fuvest)");

  const fullResponse = await request.get("/llms-full.txt");
  expect(fullResponse.headers()["x-robots-tag"]).toBe("noindex");
  const full = await fullResponse.text();
  expect(full).toContain("### Quando é a prova da Fuvest 2027?");
});
