import Shop from "../../src/views/shop";
import { routeSeo } from "../../src/lib/siteSeo";
import { buildMetadata } from "../../src/lib/metadata";

export const metadata = buildMetadata({
  title: routeSeo["/shop"].title,
  description: routeSeo["/shop"].description,
  path: "/shop",
});

export default function ShopPage() {
  return <Shop />;
}