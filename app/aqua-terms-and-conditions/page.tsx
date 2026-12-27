import TermsPage from "../terms-and-conditions/terms-page";

export { generateMetadata } from "../terms-and-conditions/terms-page";

export default function AquaTermsPage(props: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  return <TermsPage {...props} basePath="/aqua-terms-and-conditions" />;
}
