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

test("asunto and mensaje prefill the contact form", async ({ request }) => {
  const fields = await contactFields(
    request,
    "/?asunto=%20Issue%20con%20trx%201234%20&mensaje=La%20trx%201234%20no%20lleg%C3%B3#mensaje-directo",
  );
  expect(fields).toEqual({ message: "La trx 1234 no llegó", subject: "Issue con trx 1234" });
});

test("without parameters the contact form stays empty", async ({ request }) => {
  expect(await contactFields(request, "/")).toEqual({ message: "", subject: "" });
});

test("a repeated parameter is ignored", async ({ request }) => {
  expect(await contactFields(request, "/?asunto=uno&asunto=dos&mensaje=hola")).toEqual({
    message: "hola",
    subject: "",
  });
});

test("prefills are cut to the limits the submit route accepts", async ({ request }) => {
  const fields = await contactFields(request, `/?asunto=${"a".repeat(200)}&mensaje=${"b".repeat(900)}`);
  expect(fields).toEqual({ message: "b".repeat(800), subject: "a".repeat(120) });
});

test("markup in a prefill is rendered as text", async ({ request }) => {
  const fields = await contactFields(request, "/?asunto=%3Cscript%3Ex%3C%2Fscript%3E");
  expect(fields.subject).toBe("&lt;script&gt;x&lt;/script&gt;");
});

// Whatever lands in the honeypot makes the submit route drop the message.
test("the honeypot is out of the visitor's sight", async ({ page }) => {
  await page.goto("/");
  const box = await page.locator('#mensaje-directo [name="website"]').boundingBox();
  expect(box.x + box.width).toBeLessThan(0);
});
