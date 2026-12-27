import PrivacyPage from "./privacy-page";

export { generateMetadata } from "./privacy-page";

export default function PrivacyRoute(props: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  return <PrivacyPage {...props} />;
}
