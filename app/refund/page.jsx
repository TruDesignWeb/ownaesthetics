import RefundPolicy from "../../src/views/refundpolicy";
import { routeSeo } from "../../src/lib/siteSeo";
import { buildMetadata } from "../../src/lib/metadata";

export const metadata = buildMetadata({
  title: routeSeo["/refund"].title,
  description: routeSeo["/refund"].description,
  path: "/refund",
});

export default function RefundPage() {
  return <RefundPolicy />;
}
