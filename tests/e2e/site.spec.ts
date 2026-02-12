import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: /Coiffure Rieder/ },
  { path: "/leistungen", title: /Leistungen/ },
  { path: "/ueber-uns", title: /Über uns/ },
  { path: "/kontakt", title: /Kontakt/ },
  { path: "/impressum", title: /Impressum/ },
  { path: "/datenschutz", title: /Datenschutzerklärung/ },
];

test.describe("Page health and SEO", () => {
  for (const pageDef of pages) {
    test(`loads ${pageDef.path} with seo basics`, async ({ page }) => {
      const response = await page.goto(pageDef.path);
      expect(response?.ok()).toBeTruthy();
      await expect(page).toHaveTitle(pageDef.title);

      const description = page.locator('meta[name="description"]');
      await expect(description).toHaveAttribute("content", /.+/);

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("body")).not.toContainText("404");
    });
  }
});

test("header and footer navigation links are valid", async ({ page }) => {
  await page.goto("/");

  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((anchors) => [...new Set(anchors.map((a) => a.getAttribute("href")).filter(Boolean))] as string[]);

  for (const href of hrefs) {
    const response = await page.request.get(href);
    expect(response.ok(), `Expected ${href} to be reachable`).toBeTruthy();
    expect(response.status()).not.toBe(404);
  }
});

test("cta links for contact and phone exist and are actionable", async ({ page }) => {
  await page.goto("/");

  const main = page.locator("main");
  await expect(main.getByRole("link", { name: /Jetzt Termin anfragen/i })).toHaveAttribute("href", "/kontakt");
  await expect(main.getByRole("link", { name: /Direkt anrufen/i })).toHaveAttribute("href", /tel:\+41326722604/);
});

test("contact form validation and success state", async ({ page }) => {
  await page.goto("/kontakt");

  await page.getByRole("button", { name: /Anfrage senden/i }).click();
  await expect(page.getByText(/Bitte korrigiere die markierten Felder/i)).toBeVisible();

  await page.getByLabel("Name").fill("Alex Muster");
  await page.getByLabel("E-Mail").fill("alex@example.ch");
  await page.getByLabel("Telefon").fill("055 222 11 44");
  await page.getByLabel("Nachricht").fill("Ich möchte einen Termin für Schnitt und Farbe.");
  await page.getByRole("button", { name: /Anfrage senden/i }).click();

  await expect(page.getByText(/Danke! Deine Anfrage wurde erfasst/i)).toBeVisible();
});

test("form fields are labelled and interactive elements are focusable", async ({ page }) => {
  await page.goto("/kontakt");

  await expect(page.getByLabel("Name")).toBeVisible();
  await expect(page.getByLabel("E-Mail")).toBeVisible();
  await expect(page.getByLabel("Telefon")).toBeVisible();
  await expect(page.getByLabel("Nachricht")).toBeVisible();

  const interactiveCount = await page.locator("a, button, input, textarea, summary").count();
  expect(interactiveCount).toBeGreaterThan(8);

  await page.keyboard.press("Tab");
  const activeTagName = await page.evaluate(() => document.activeElement?.tagName);
  expect(["A", "BUTTON", "INPUT", "TEXTAREA", "SUMMARY"]).toContain(activeTagName);
});

// The site has no raster/inline images beyond OG assets, so there are no missing alt texts to validate.
test("images with alt text check", async ({ page }) => {
  await page.goto("/");
  const images = page.locator("img");
  const count = await images.count();

  for (let i = 0; i < count; i += 1) {
    await expect(images.nth(i)).toHaveAttribute("alt", /.+/);
  }
});
