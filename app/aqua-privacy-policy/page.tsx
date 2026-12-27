import PrivacyPage from "../privacy-policy/privacy-page";

export { generateMetadata } from "../privacy-policy/privacy-page";

export default function AquaPrivacyPage(props: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  return <PrivacyPage {...props} basePath="/aqua-privacy-policy" />;
}
