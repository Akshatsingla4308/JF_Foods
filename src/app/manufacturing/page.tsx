import { Gallery } from "@/components/gallery";
import localAssets from "@/lib/asset-map.json";
import { PageHeading, EnquiryCTA } from "@/components/ui";
import { Photo } from "@/components/photo";
import { Locations } from "@/components/locations";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Manufacturing",
  "Explore Jadli Foods manufacturing, sourcing, processing and facilities in Roorkee and Chittoor.",
  "/manufacturing",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="INSIDE JADLI FOODS"
        title="Inside our factories"
        description="From the selection of fruit to the final packed product, our manufacturing is guided by food technology and quality checks."
      />
      <section className="wrap content-split">
        <div className="content-photo">
          <Photo
            src="images/Infrastructure.jpg"
            alt="Jadli Foods manufacturing equipment and infrastructure"
          />
        </div>
        <div>
          <h2>Built around the product.</h2>
          <p>
            Jadli Foods describes multi-location manufacturing facilities with
            HACCP systems, hygienic processing, storage and bulk manufacturing
            capabilities. Food technologists supervise the production process,
            with quality analysts involved from sourcing through delivery.
          </p>
          <h3>Aseptic processing & canning</h3>
          <p>
            The fruit range includes products processed through aseptic and
            canning sections. Product pages provide published packing formats
            where available.
          </p>
          <h3>Individually quick frozen fruit</h3>
          <p>
            IQF processing freezes fruit rapidly to help preserve taste and
            texture. The published range includes mango dices and red papaya
            pieces.
          </p>
          <h3>Private label & custom packing</h3>
          <p>
            Alongside Mansa, Jadli Foods packs products under private brand
            names. Contact the team to discuss product and packaging
            requirements.
          </p>
        </div>
      </section>
      <div className="wrap">
        <span className="eyebrow">OUR LOCATIONS</span>
        <h2 style={{ marginTop: 16 }}>Where the work happens.</h2>
        <Locations />
      </div>
      <div className="wrap">
        <div className="section-top">
          <h2>Inside our facilities.</h2>
        </div>
        <Gallery
          items={Object.keys(localAssets)
            .filter((p) => p.startsWith("factory/"))
            .map((src, i) => ({
              src,
              alt: `Jadli Foods factory — photograph ${i + 1}`,
            }))}
        />
      </div>
      <EnquiryCTA />
    </>
  );
}
