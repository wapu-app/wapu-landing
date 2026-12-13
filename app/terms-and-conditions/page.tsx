import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { EMAIL_TOKEN, TERMS, type Block } from "./terms";

type Lang = "es" | "en";
type Props = { searchParams: Promise<{ lang?: string | string[] }> };

// Only the exact string "en" selects English; anything else falls back to Spanish.
const pickLang = (lang: string | string[] | undefined): Lang => (lang === "en" ? "en" : "es");

const META: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Términos de Servicio | WapuPay",
    description: "Términos de Servicio de la plataforma WapuPay.",
  },
  en: {
    title: "Terms of Service | WapuPay",
    description: "Terms of Service of the WapuPay platform.",
  },
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { lang } = await searchParams;
  return META[pickLang(lang)];
}

const EMAIL_ALT: Record<Lang, string> = {
  es: "support arroba wapupay punto com",
  en: "support at wapupay dot com",
};

// The support address is an image so scrapers find no email in the HTML.
function Text({ children, lang }: { children: string; lang: Lang }) {
  const parts = children.split(EMAIL_TOKEN);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimization needed
        <img
          src="/support-email.svg"
          alt={EMAIL_ALT[lang]}
          style={{ display: "inline", height: "1.25em", width: "auto", verticalAlign: "-0.3125em" }}
        />
      )}
      {part}
    </Fragment>
  ));
}

function BlockView({ block, lang }: { block: Block; lang: Lang }) {
  if (typeof block === "string") {
    return (
      <p className="mt-4">
        <Text lang={lang}>{block}</Text>
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6">
        {block.list.map((item) => (
          <li key={item}>
            <Text lang={lang}>{item}</Text>
          </li>
        ))}
      </ul>
    );
  }
  if ("h3" in block) return <h3 className="mt-8 text-xl font-semibold text-white">{block.h3}</h3>;
  return <h4 className="mt-6 text-base font-semibold text-white">{block.h4}</h4>;
}

export default async function TermsPage({ searchParams }: Props) {
  const lang = pickLang((await searchParams).lang);
  const t = TERMS[lang];
  const toggle = (code: Lang) => (
    <Link
      href={`/terms-and-conditions?lang=${code}`}
      hrefLang={code}
      aria-current={lang === code ? "page" : undefined}
      className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
        lang === code ? "bg-[var(--lat-electric)] text-black" : "text-[var(--lat-muted)] hover:text-white"
      }`}
    >
      {code.toUpperCase()}
    </Link>
  );

  return (
    <main className="lat-page">
      <div className="lat-nav-wrap">
        <nav className="lat-nav" aria-label="Main">
          <Link className="lat-brand" href="/">
            <span className="lat-brand-mark">
              wap<span className="lat-brand-u">u</span>
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="mr-1 whitespace-nowrap rounded-full border border-[var(--lat-line)] px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {lang === "en" ? "← Back to Wapu" : "← Volver a Wapu"}
            </Link>
            {toggle("es")}
            {toggle("en")}
          </div>
        </nav>
      </div>

      <article
        lang={lang}
        className="mx-auto w-full max-w-[760px] px-5 pb-24 pt-10 text-base leading-7 text-[var(--lat-muted)]"
      >
        <h1 className="text-3xl font-bold text-white sm:text-4xl">{t.title}</h1>
        <p className="mt-2 text-sm text-[var(--lat-soft)]">{t.updated}</p>
        {t.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
            {section.blocks.map((block, i) => (
              <BlockView key={i} block={block} lang={lang} />
            ))}
          </section>
        ))}
        <p className="mt-12">
          <Link href="/" className="text-white underline underline-offset-2">
            {t.back}
          </Link>
        </p>
      </article>
    </main>
  );
}
