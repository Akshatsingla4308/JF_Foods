import { Catalogue } from "@/components/catalogue";
import { PageHeading, EnquiryCTA } from "@/components/ui";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Our products",
  "Explore fruit pulps, concentrates, IQF fruit, bakery ingredients and Mansa products.",
  "/products",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="THE JADLI FOODS COLLECTION"
        title="Product catalogue"
        description="Search by fruit, flavour or format, then compare the specifications and packing options for your order."
      />
      <Catalogue />
      <EnquiryCTA />
    </>
  );
}
