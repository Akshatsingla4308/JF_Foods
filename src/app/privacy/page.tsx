import { PageHeading } from "@/components/ui";
import { company } from "@/lib/content";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Privacy & enquiries",
  "How information submitted through this website’s enquiry form is handled.",
  "/privacy",
);
export default function Page() {
  return (
    <>
      <PageHeading eyebrow="WEBSITE INFORMATION" title="Privacy & enquiries." />
      <div className="wrap prose">
        <h2>What you submit</h2>
        <p>
          The enquiry form requests your name, business email, phone number,
          company, country, product of interest and message. Please provide only
          information needed to discuss your business enquiry and do not include
          sensitive personal information.
        </p>
        <h2>How the form works</h2>
        <p>
          When email delivery is enabled, the details you submit are sent to the
          configured Jadli Foods enquiry mailbox through an email delivery
          provider, to help the team respond. The website does not create a
          customer account or store submissions in a website database. Hosting
          and email services may process technical logs.
        </p>
        <h2>Your choices</h2>
        <p>
          You can contact the team directly instead of using the form. For
          questions about your submitted information or a request to update or
          delete it, email{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
        <h2>Cookies & external services</h2>
        <p>
          This implementation does not include advertising or analytics
          trackers. Catalogue links, maps and social links take you to external
          services with their own privacy practices.
        </p>
      </div>
    </>
  );
}
