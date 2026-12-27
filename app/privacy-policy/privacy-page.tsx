import type { Metadata } from "next";
import LegalPage, { pickLang } from "../terms-and-conditions/terms-page";
import { PRIVACY } from "./privacy";

type Props = { searchParams: Promise<{ lang?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lang = pickLang((await searchParams).lang);
  return {
    title: `${PRIVACY[lang].title} | WapuPay`,
    description: lang === "en"
      ? "Privacy Policy of the WapuPay platform."
      : "Política de Privacidad de la plataforma WapuPay.",
  };
}

export default function PrivacyPage({
  searchParams,
  basePath = "/privacy-policy",
}: Props & { basePath?: string }) {
  return <LegalPage searchParams={searchParams} basePath={basePath} content={PRIVACY} />;
}
