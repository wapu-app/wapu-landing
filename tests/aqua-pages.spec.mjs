import { expect, test } from "@playwright/test";

const EMAIL = "support" + "@" + "wapupay.com";
const article = (html) => html.match(/<article\b[\s\S]*?<\/article>/)?.[0];

for (const lang of ["es", "en"]) {
  test(`AQUA terms match the existing ${lang} terms and keep their language links`, async ({ request }) => {
    const original = await request.get(`/terms-and-conditions?lang=${lang}`);
    const copy = await request.get(`/aqua-terms-and-conditions?lang=${lang}`);
    expect(copy.status()).toBe(200);
    const html = await copy.text();
    expect(article(html)).toBe(article(await original.text()));
    for (const code of ["es", "en"]) {
      expect(html).toContain(`href="/aqua-terms-and-conditions?lang=${code}"`);
    }
    expect(html).not.toContain(EMAIL);
  });
}

for (const path of ["/privacy-policy", "/aqua-privacy-policy"]) {
  test(`${path} serves the supplied seven sections with an image-only contact address`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain("Política de Privacidad</h1>");
    expect(html.match(/<h2\b/g)).toHaveLength(7);
    expect(html).toContain("Verificación de identidad y prevención de actividades ilícitas");
    expect(html).toContain("WapuPay no vende datos personales.");
    expect(html).toContain("hasta cinco años");
    expect(html).toContain("hasta doce meses");
    expect(html).toContain("26 de diciembre de 2026");
    expect(html).toContain('src="/support-email.svg"');
    expect(html).not.toContain(EMAIL);
    expect(html).not.toContain("mailto:");
    expect(html).not.toContain("[Fecha]");
  });

  for (const [lang, title] of [["es", "Política de Privacidad"], ["en", "Privacy Policy"]]) {
    test(`${path} renders ${lang} with language links on the same route`, async ({ request }) => {
      const response = await request.get(`${path}?lang=${lang}`);
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain(`<article lang="${lang}"`);
      expect(html).toContain(`${title}</h1>`);
      expect(html).toContain(`<title>${title} | WapuPay</title>`);
      expect(html.match(/<h2\b/g)).toHaveLength(7);
      for (const code of ["es", "en"]) {
        const link = html.match(new RegExp(`<a\\b[^>]*href="${path}\\?lang=${code}"[^>]*>`))?.[0];
        expect(link).toBeDefined();
        expect(link.includes('aria-current="page"')).toBe(code === lang);
      }
      expect(html).toContain('src="/support-email.svg"');
      expect(html).not.toContain(EMAIL);
      if (lang === "en") {
        expect(html).toContain("WapuPay does not sell personal data.");
        expect(html).toContain("up to five years");
        expect(html).toContain("up to twelve months");
        expect(html).toContain('alt="support at wapupay dot com"');
      }
    });
  }

  for (const query of ["lang=xx", "lang=en&lang=es"]) {
    test(`${path}?${query} falls back to Spanish`, async ({ request }) => {
      const html = await (await request.get(`${path}?${query}`)).text();
      expect(html).toContain('<article lang="es"');
    });
  }
}

for (const lang of ["es", "en"]) {
test(`both privacy URLs display identical ${lang} policies`, async ({ request }) => {
  const original = await request.get(`/privacy-policy?lang=${lang}`);
  const aqua = await request.get(`/aqua-privacy-policy?lang=${lang}`);
  expect(original.status()).toBe(200);
  expect(aqua.status()).toBe(200);
  expect(article(await aqua.text())).toBe(article(await original.text()));
});
}

test("AQUA FAQ includes only the home sections from escrow through honest questions", async ({ request }) => {
  const response = await request.get("/aqua-faq");
  expect(response.status()).toBe(200);
  const html = await response.text();
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  expect(main).toBeDefined();
  expect([...main.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]))
    .toEqual(["escrow", "personas", "ayuda"]);
  expect(main).toContain("Escrow acelerado");
  expect(main).toContain("teatro corporativo");
  expect(main).toContain("honestas");
  expect(main.match(/<details\b/g)).toHaveLength(6);
  expect(main).not.toMatch(/<(header|nav|form|iframe)\b/);
  expect(main).not.toContain("turnstile");
  expect(main).not.toContain("Entrar a Wapu");
  expect(main).not.toContain("lat-hero");
});

for (const width of [390, 1440]) {
  test(`FAQ is readable and questions expand at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/aqua-faq");
    await expect(page.getByText("Escrow acelerado", { exact: true })).toBeVisible();
    const question = page.locator("details").first();
    await question.locator("summary").click();
    await expect(question.locator("p")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });

  for (const path of ["/privacy-policy", "/aqua-privacy-policy"]) {
    test(`privacy language toggle stays on ${path} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await page.getByRole("link", { name: "EN", exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}\\?lang=en$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.getByRole("link", { name: "ES", exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}\\?lang=es$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de Privacidad");
    });
  }
}

for (const path of ["/", "/aqua-faq"]) {
  test(`${path} explains Fast escrow and the progressive spending limit`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
    const text = main.replace(/<[^>]*>/g, "").replace(/\s+/g, " ");
    expect(text).toContain("Escrow acelerado");
    expect(text).toContain("P2P SEGURO Y RAPIDO");
    expect(text).toContain("Podés elegir la opción Fast");
    expect(text).toContain("Actualmente, el límite de gasto va incrementando de acuerdo al puntaje y uso de cada usuario. Comienza en 100 USD por mes, y puede subir hasta 5000 USD por mes.");
    expect(text).not.toContain("Escrow invisible");
    expect(text).not.toContain("No negociás con desconocidos");
    expect(text).not.toContain("Wapu manda las transacciones");
    if (path === "/") {
      expect(text).toContain("El P2P liquida");
      expect(text).not.toContain("Wapu liquida");
      const heading = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      expect(heading).toBe("Transferí pesos usando tus BTC o USDT.");
    }
  });
}
