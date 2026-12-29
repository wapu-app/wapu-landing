import type { Metadata } from "next";
import ArgLanding from "../arg/arg-landing";
import { getSignupUrl } from "../campaign-signup";

export const metadata: Metadata = {
  title: "Preguntas frecuentes | WapuPay",
  description: "Cómo funciona el escrow de WapuPay, para quiénes está pensado y respuestas a las dudas más frecuentes.",
};

export default function AquaFaqPage() {
  return <ArgLanding only="faq" contactMessage="" contactSubject="" signupUrl={getSignupUrl(undefined)} />;
}
