import { Download } from "lucide-react";
import { PageHeading } from "@/components/ui";
import { catalogues } from "@/lib/content";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Catalogues",
  "Download the Mansa FMCG / HORECA and international Jadli Foods catalogues.",
  "/catalogues",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="RESOURCES & DOWNLOADS"
        title="Product catalogues"
        description="Browse our published catalogues for the Mansa food service range and international product collection."
      />
      <div className="wrap download-list">
        {catalogues.map((c) => (
          <article className="download" key={c.url}>
            <div>
              <h2>{c.name}</h2>
              <p>{c.description}</p>
              <small>PDF · {c.size} · opens in a new tab</small>
            </div>
            <a className="button" href={c.url} target="_blank" rel="noreferrer">
              Open catalogue <Download size={18} />
            </a>
          </article>
        ))}
        <p className="note">
          These are large documents. For a specific product specification or a
          smaller file, contact our team.
        </p>
      </div>
    </>
  );
}
