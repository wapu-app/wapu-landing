import { expect, test } from "@playwright/test";

const ES = "← Volver a Wapu";
const EN = "← Back to Wapu";
const pages = [
  ["/terms-and-conditions", ES, false],
  ["/terms-and-conditions?lang=en", EN, false],
  ["/api-docs", ES, true],
  ["/api-docs/en", EN, true],
];

for (const [path, label, scalar] of pages) {
  test(`${path} has a back-to-Wapu link`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toMatch(new RegExp(`<a\\b[^>]*href="/"[^>]*>${label}</a>`));
    if (scalar) expect(html).toContain('<div id="app"></div>');
  });
}
