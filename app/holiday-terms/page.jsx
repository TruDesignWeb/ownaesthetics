import HolidayTerms from "../../src/views/holidayterms";
import { routeSeo } from "../../src/lib/siteSeo";
import { buildMetadata } from "../../src/lib/metadata";

export const metadata = buildMetadata({
  title: "12 Days of Christmas Terms of Service | Own Aesthetics",
  description: "Review the Terms of Service for 12 Days of Christmas purchases from Own Aesthetics.",
  path: "/holiday-terms",
});

export default function HolidayTermsPage() {
  return <HolidayTerms />;
}
