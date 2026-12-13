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

for (const [path, lang] of [["/api-docs", "es"], ["/api-docs/en", "en"]]) {
  test(`${path} top bar has the brand and the language toggle`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html).toMatch(/<a class="wapu-brand" href="\/">wap<span>u<\/span><\/a>/);
    const toggle = (code, href) => html.match(new RegExp(`<a class="wapu-lang" href="${href}" hreflang="${code}"[^>]*>`))?.[0];
    expect(toggle("es", "/api-docs")).toBeTruthy();
    expect(toggle("en", "/api-docs/en")).toBeTruthy();
    expect(toggle(lang, lang === "es" ? "/api-docs" : "/api-docs/en")).toContain('aria-current="page"');
    expect(toggle(lang === "es" ? "en" : "es", lang === "es" ? "/api-docs/en" : "/api-docs")).not.toContain("aria-current");
  });
}
