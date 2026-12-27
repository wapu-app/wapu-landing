import { expect, test } from "@playwright/test";

for (const width of [390, 768, 1024, 1440, 1920]) {
  test(`manifest title and paragraph align with the shared content margins at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.querySelector(".lat-manifest").scrollIntoView({ block: "center" }));
    await expect(page.locator(".lat-manifest h2")).toBeVisible();

    const bounds = await page.evaluate(() => {
      const box = (selector) => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { left: rect.left, right: rect.right, width: rect.width };
      };
      return {
        shell: box(".lat-manifest .lat-shell"),
        title: box(".lat-manifest h2"),
        paragraph: box(".lat-manifest p"),
        flow: box("#flujo .lat-shell"),
        viewport: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
      };
    });

    expect(Math.abs(bounds.shell.left - bounds.flow.left)).toBeLessThan(1);
    expect(Math.abs(bounds.shell.right - bounds.flow.right)).toBeLessThan(1);
    expect(Math.abs(bounds.title.left - bounds.flow.left)).toBeLessThan(1);
    expect(Math.abs(bounds.paragraph.left - bounds.flow.left)).toBeLessThan(1);
    expect(bounds.shell.left).toBeGreaterThan(0);
    expect(bounds.shell.right).toBeLessThan(bounds.viewport);
    expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.viewport);
  });
}

test("the home closing CTA invites users to move Bitcoin without the KYC claim", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  const closing = html.match(/<section\b[^>]*\bid="cta"[\s\S]*?<\/section>/)?.[0];
  expect(closing).toBeDefined();
  const heading = closing.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1]
    .replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  expect(heading).toBe("Entrá, depositá y mové Bitcoin.");
});
