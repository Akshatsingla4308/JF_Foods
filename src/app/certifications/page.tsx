import { Gallery } from "@/components/gallery";
import localAssets from "@/lib/asset-map.json";
import { PageHeading, EnquiryCTA, TextLink } from "@/components/ui";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Quality & certifications",
  "Explore Jadli Foods published food safety credentials and quality control approach.",
  "/certifications",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="QUALITY & FOOD SAFETY"
        title="Quality & certifications"
        description="Quality checks connect our sourcing, production and packaging. Explore the credentials and standards described in the company’s published information."
      />
      <div className="wrap prose">
        <h2>Food safety management</h2>
        <p>
          Jadli Foods lists FSSC 22000 certification through URS, UK, for its
          food safety management system and describes its manufacturing
          facilities as HACCP accredited.
        </p>
        <h2>Manufacturing & export recognition</h2>
        <p>
          Our company profile lists Star Manufacturer Export House recognition
          from the Government of India. It also references APEDA, CII, FICCI,
          PHD, AEPC and URS.
        </p>
        <h2>Quality through the process</h2>
        <p>
          A multi-stage quality checking approach involves agronomists and food
          analysts where produce is grown, food technologists during processing,
          and quality control before delivery.
        </p>
        <h2>Documentation for your business</h2>
        <p>
          For current certificate copies, validity dates and the scope
          applicable to a specific product or facility, please contact our team.
        </p>
        <TextLink href="/contact?product=Certification%20documents">
          Request current documentation
        </TextLink>
      </div>
      <div className="wrap">
        <div className="section-top">
          <div>
            <h2>Published certificate documents.</h2>
            <p>
              Original company documents. Please request current validity and
              scope before relying on a certificate.
            </p>
          </div>
        </div>
        <Gallery
          items={Object.keys(localAssets)
            .filter((p) => p.startsWith("certificates/"))
            .map((src, i) => ({
              src,
              alt: `Published certificate document ${i + 1}`,
            }))}
        />
      </div>
      <EnquiryCTA />
    </>
  );
}
