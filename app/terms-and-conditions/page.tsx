import TermsPage from "./terms-page";

export { generateMetadata } from "./terms-page";

export default function TermsRoute(props: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  return <TermsPage {...props} />;
}
