import type { Metadata } from "next";
import ArgLanding from "./arg/arg-landing";
import { getSignupUrl } from "./campaign-signup";
import { CONTACT_FIELD_LIMITS, getContactPrefill } from "./contact-form";

export const metadata: Metadata = {
  title: "Wapu Argentina | Bitcoin y pagos P2P",
  description:
    "Wapu para Argentina: deposita cripto, envia a banco, alias, CBU, CVU, MercadoPago o Wapu ID, y opera Bitcoin sin KYC con escrow.",
};

type HomePageProps = {
  searchParams: Promise<{
    asunto?: string | string[];
    campaign?: string | string[];
    mensaje?: string | string[];
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { asunto, campaign, mensaje } = await searchParams;
  return (
    <ArgLanding
      contactMessage={getContactPrefill(mensaje, CONTACT_FIELD_LIMITS.message)}
      contactSubject={getContactPrefill(asunto, CONTACT_FIELD_LIMITS.subject)}
      signupUrl={getSignupUrl(campaign)}
    />
  );
}
