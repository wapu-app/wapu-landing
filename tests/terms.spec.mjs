import { expect, test } from "@playwright/test";

const PATH = "/terms-and-conditions";
const EMAIL = "support" + "@" + "wapupay.com";
const spanish = [PATH, `${PATH}?lang=es`, `${PATH}?lang=xx`, `${PATH}?lang=en&lang=es`];

const count = (html, tag) => (html.match(new RegExp(`<${tag}[\\s>]`, "g")) ?? []).length;
const h1 = (html) =>
  html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, "").trim();

async function load(request, path) {
  const response = await request.get(path);
  expect(response.status()).toBe(200);
  return response.text();
}

function commonChecks(html, { title, minutes }) {
  expect(html).not.toMatch(new RegExp("pay" + "dece", "i"));
  expect(html).not.toContain(EMAIL);
  expect(html.split('src="/support-email.svg"').length - 1).toBe(1);
  expect(html).toContain(minutes);
  expect(html).toContain(`<title>${title}</title>`);
}

for (const path of spanish) {
  test(`${path} renders Spanish`, async ({ request }) => {
    const html = await load(request, path);
    expect(html).toContain('<article lang="es"');
    expect(h1(html)).toBe("Términos de Servicio");
    commonChecks(html, { title: "Términos de Servicio | WapuPay", minutes: "15 minutos" });
  });
}

test("?lang=en renders English", async ({ request }) => {
  const html = await load(request, `${PATH}?lang=en`);
  expect(html).toContain('<article lang="en"');
  expect(h1(html)).toBe("Terms of Service");
  commonChecks(html, { title: "Terms of Service | WapuPay", minutes: "15 minutes" });
});

test("ES and EN have the same number of headings", async ({ request }) => {
  const es = await load(request, PATH);
  const en = await load(request, `${PATH}?lang=en`);
  for (const tag of ["h2", "h3", "h4"]) {
    expect(count(en, tag), tag).toBe(count(es, tag));
  }
});

test("support email image is served and holds no plain address", async ({ request }) => {
  const response = await request.get("/support-email.svg");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
  expect(await response.text()).not.toContain(EMAIL);
});
