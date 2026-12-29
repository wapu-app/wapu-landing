import type { Metadata } from "next";
import ArgLanding from "../arg/arg-landing";
import { getSignupUrl } from "../campaign-signup";
import { CONTACT_FIELD_LIMITS, getContactPrefill } from "../contact-form";

export const metadata: Metadata = {
  title: "Soporte | WapuPay",
  description: "Escribile a WapuPay: contanos qué querés resolver y te respondemos.",
};

type SupportPageProps = {
  searchParams: Promise<{
    asunto?: string | string[];
    mensaje?: string | string[];
  }>;
};

export default async function SupportPage({ searchParams }: SupportPageProps) {
  const { asunto, mensaje } = await searchParams;
  return (
    <ArgLanding
      only="support"
      contactMessage={getContactPrefill(mensaje, CONTACT_FIELD_LIMITS.message)}
      contactSubject={getContactPrefill(asunto, CONTACT_FIELD_LIMITS.subject)}
      signupUrl={getSignupUrl(undefined)}
    />
  );
}
