import { expect, test } from "@playwright/test";

// Read the server-rendered form so the prefill works before hydration.
async function contactFields(request, path) {
  const response = await request.get(path);
  expect(response.status()).toBe(200);
  const html = await response.text();
  const subject = html.match(/<input\b[^>]*\bid="lat-contact-subject"[^>]*>/)?.[0];
  const message = html.match(/<textarea\b[^>]*\bid="lat-contact-message"[^>]*>([\s\S]*?)<\/textarea>/)?.[1];
  expect(html).toMatch(/<form\b[^>]*\bid="mensaje-directo"/);
  expect(subject).toBeDefined();
  expect(message).toBeDefined();
  return { message, subject: subject.match(/\bvalue="([^"]*)"/)?.[1] ?? "" };
}

for (const path of ["/", "/support"]) {
  test(`${path}: asunto and mensaje prefill the contact form`, async ({ request }) => {
    const fields = await contactFields(
      request,
      `${path}?asunto=%20Issue%20con%20trx%201234%20&mensaje=La%20trx%201234%20no%20lleg%C3%B3#mensaje-directo`,
    );
    expect(fields).toEqual({ message: "La trx 1234 no llegó", subject: "Issue con trx 1234" });
  });

  test(`${path}: without parameters the contact form stays empty`, async ({ request }) => {
    expect(await contactFields(request, path)).toEqual({ message: "", subject: "" });
  });

  test(`${path}: a repeated parameter is ignored`, async ({ request }) => {
    expect(await contactFields(request, `${path}?asunto=uno&asunto=dos&mensaje=hola`)).toEqual({
      message: "hola",
      subject: "",
    });
  });

  test(`${path}: prefills are cut to the limits the submit route accepts`, async ({ request }) => {
    const fields = await contactFields(request, `${path}?asunto=${"a".repeat(200)}&mensaje=${"b".repeat(900)}`);
    expect(fields).toEqual({ message: "b".repeat(800), subject: "a".repeat(120) });
  });

  test(`${path}: markup in a prefill is rendered as text`, async ({ request }) => {
    const fields = await contactFields(request, `${path}?asunto=%3Cscript%3Ex%3C%2Fscript%3E`);
    expect(fields.subject).toBe("&lt;script&gt;x&lt;/script&gt;");
  });

  // Whatever lands in the honeypot makes the submit route drop the message.
  test(`${path}: the honeypot is out of the visitor's sight`, async ({ page }) => {
    await page.goto(path);
    const box = await page.locator('#mensaje-directo [name="website"]').boundingBox();
    expect(box.x + box.width).toBeLessThan(0);
  });
}

test("/support only has the nav, the contact form and the closing CTA", async ({ request }) => {
  const html = await (await request.get("/support")).text();
  expect(html).toContain("<title>Soporte | WapuPay</title>");
  expect(html).toContain('id="cta"');
  expect(html).toContain("incluí en el mensaje:");
  expect(html).not.toContain("arbitrador P2P");
  for (const id of ["flujo", "escrow", "personas", "ayuda", "contacto"]) {
    expect(html).not.toContain(`id="${id}"`);
  }
  // Those sections live on the home page, so the nav links back to it.
  for (const id of ["flujo", "escrow", "ayuda", "contacto"]) {
    expect(html).toContain(`href="/#${id}"`);
  }
});
