import { Catalogue } from "@/components/catalogue";
import { PageHeading } from "@/components/ui";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Frozen foods & IQF",
  "Explore IQF mango dices and red papaya pieces, with published technical specifications.",
  "/frozen-foods",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="THE FROZEN COLLECTION"
        title="The harvest, preserved."
        description="Our IQF range includes Alphonso mango dices, Totapuri mango dices and red papaya pieces. Individually quick freezing helps retain the fruit’s original taste and texture, with no added preservatives. Open each product to explore its specifications."
      />
      <Catalogue category="frozen-iqf" />
    </>
  );
}
