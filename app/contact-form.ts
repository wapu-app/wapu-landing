export const CONTACT_FIELD_LIMITS = {
  email: 120,
  message: 800,
  name: 80,
  subject: 120,
};

// Prefills the contact form from a link such as /?asunto=...&mensaje=...#mensaje-directo.
// A repeated parameter arrives as an array and is ignored.
export function getContactPrefill(value: string | string[] | undefined, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}
