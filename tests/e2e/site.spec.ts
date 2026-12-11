import { expect, test } from "@playwright/test";

test("public navigation reaches every localized page", async ({ page }) => {
  for (const route of ["", "about", "expertise", "treatments", "anatomy", "testimonials", "booking", "contact"]) {
    const response = await page.goto(`/en${route ? `/${route}` : ""}`);
    expect(response?.status(), route || "home").toBe(200);
    await expect(page.locator("main")).toBeVisible();
  }
});

test("language switch moves to Somali and applies the document language", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "Language" }).click();
  await expect(page).toHaveURL(/\/so$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "so");
  await expect(page.getByRole("heading", { level: 1 }).first()).toContainText("Dhaqdhaqaaq");
});

test("theme toggle persists across navigation", async ({ page }) => {
  await page.goto("/en");
  const before = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: "Theme" }).click();
  const after = before === "dark" ? "light" : "dark";
  await expect(page.locator("html")).toHaveAttribute("data-theme", after);
  await page.goto("/en/about");
  await expect(page.locator("html")).toHaveAttribute("data-theme", after);
});

test("booking and contact remain visibly unavailable without secure backend", async ({ page }) => {
  for (const route of ["booking", "contact"]) {
    await page.goto(`/en/${route}`);
    await expect(page.getByRole("button", { name: "Submit request" })).toBeDisabled();
    await expect(page.getByText("This service is not configured yet.").first()).toBeVisible();
  }
});

test("admin dashboard redirects to login and unavailable auth is reported", async ({ page }) => {
  await page.goto("/en/admin");
  await expect(page).toHaveURL(/\/en\/admin\/login$/);
  await page.getByLabel("Email address").fill("admin@example.test");
  await page.getByLabel("Password").fill("a-long-test-password");
  await page.getByRole("button", { name: "Administrator sign in" }).click();
  await expect(page.locator(".form-note[role='alert']")).toContainText("Authentication is not configured.");
});

test("Somali contact page has no horizontal overflow at phone, tablet and desktop widths", async ({ page }) => {
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/so/contact");
    const sizes = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: window.innerWidth }));
    expect(sizes.body, `body overflow at ${width}px`).toBeLessThanOrEqual(sizes.viewport);
  }
});
