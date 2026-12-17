import { PageHeading } from "@/components/ui";
import { Catalogue } from "@/components/catalogue";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Mansa foods",
  "Fruit jams, pickles, sauces, squashes, syrups and canned foods from Mansa by Jadli Foods.",
  "/mansa",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="MANSA BY JADLI FOODS"
        title="The Mansa pantry"
        description="From fruit jams and tangy pickles to sauces and canned favourites, Mansa brings the Jadli Foods range to homes, retailers and food service businesses. Explore the varieties and published packaging options."
      />
      <Catalogue category="mansa" />
    </>
  );
}
