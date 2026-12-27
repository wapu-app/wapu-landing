// Keep the contact address out of the HTML, including the accessible label.
export default function SupportEmail({ lang = "es" }: { lang?: "es" | "en" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimization needed
    <img
      src="/support-email.svg"
      alt={lang === "en" ? "support at wapupay dot com" : "support arroba wapupay punto com"}
      style={{ display: "inline", height: "1.25em", width: "auto", verticalAlign: "-0.3125em" }}
    />
  );
}
