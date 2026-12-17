import { PageHeading, EnquiryCTA, TextLink } from "@/components/ui";
import { Photo } from "@/components/photo";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Our story",
  "Founded in 1999, Jadli Foods manufactures and exports fruit ingredients and processed foods from India.",
  "/about",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="OUR STORY · SINCE 1999"
        title="Our story"
        description="Jadli Foods (India) Pvt. Ltd. brings together food technology, agricultural knowledge and a commitment to quality in every stage of food manufacturing."
      />
      <section className="wrap content-split">
        <div className="content-photo">
          <Photo
            src="images/why-choose-bg.jpg"
            alt="Mangoes ripening on the branch"
            fit="cover"
          />
        </div>
        <div>
          <h2>New Delhi, 1999</h2>
          <p>
            Established as a private limited company in 1999, Jadli Foods
            manufactures and exports fruit pulps, concentrates and processed
            foods. The company operates from its headquarters in New Delhi and
            serves domestic and international food businesses.
          </p>
          <p>
            Our work brings together food technologists, agronomists, analysts,
            engineers and quality controllers. Their expertise supports
            sourcing, processing, packaging and distribution.
          </p>
          <p>
            Mansa is our food brand, with a range spanning jams, squashes,
            sauces, pickles, syrups and canned fruits and vegetables. We also
            pack food products under private labels for buyers around the world.
          </p>
          <TextLink href="/products">Explore our product world</TextLink>
        </div>
      </section>
      <section className="wrap prose">
        <h2>Connected to the growing regions.</h2>
        <p>
          The company’s sourcing network spans Ratnagiri, Mysore, South Gujarat,
          Krishnagiri, Chittoor, Shimla, Jammu & Kashmir, Meerut, Lucknow and
          Assam. Regional agronomists support farmers in maintaining the quality
          of produce and raw materials.
        </p>
        <h2>People behind the process.</h2>
        <p>
          Food technologists oversee production from raw materials through to
          packaging. Our team also includes skilled workers, packing personnel,
          sales and marketing specialists, logistics support and supporting
          staff.
        </p>
        <h2>Long-term partnerships.</h2>
        <p>
          We supply fruit ingredients to juice and dairy industries and
          distribute products in domestic and international markets. Custom
          packing and samples can be discussed with the sales team.
        </p>
        <h2>Our values.</h2>
        <p>
          Dignity, trust, respect and fair business practice guide the company’s
          approach to its customers and partners.
        </p>
      </section>
      <EnquiryCTA />
    </>
  );
}
