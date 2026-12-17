import { PageHeading } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Gallery",
  "Explore Jadli Foods products, manufacturing and company moments.",
  "/gallery",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="A CLOSER LOOK"
        title="Photo gallery"
        description="A selection of product, infrastructure and company images from Jadli Foods."
      />
      <div className="wrap">
        <Gallery />
      </div>
    </>
  );
}
