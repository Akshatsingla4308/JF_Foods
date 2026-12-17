import { PageHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { Locations } from "@/components/locations";
import { company } from "@/lib/content";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Contact & request a quote",
  "Contact Jadli Foods for product quotations, packaging, specifications and business enquiries.",
  "/contact",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const query = await searchParams;
  const product =
    typeof query.product === "string" ? query.product.slice(0, 150) : "";
  return (
    <>
      <PageHeading
        eyebrow="LET’S TALK"
        title="Request a quote"
        description="Tell us what you need, how much and where it needs to go. We can also help with samples, technical sheets and private label packing."
      />
      <div className="wrap contact-layout">
        <EnquiryForm product={product} />
        <aside className="contact-sidebar">
          <h2>Prefer a conversation?</h2>
          <p>Connect with our sales and marketing team directly.</p>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`tel:${company.tel}`}>{company.phone}</a>
          <h3>Head office</h3>
          <p>{company.address}</p>
          <p className="note">Fax: +91-11-27555462</p>
        </aside>
      </div>
      <div className="wrap">
        <span className="eyebrow">OUR OFFICES & FACILITIES</span>
        <Locations />
      </div>
    </>
  );
}
