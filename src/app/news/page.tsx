import Link from "next/link";
import { PageHeading, TextLink } from "@/components/ui";
import { news } from "@/lib/content";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "News & events",
  "Company awards, news and industry updates from Jadli Foods.",
  "/news",
);
export default function Page() {
  return (
    <>
      <PageHeading
        eyebrow="NEWS & EVENTS"
        title="News & events"
        description="Company recognition, industry conversations and updates from the world of Jadli Foods."
      />
      <div className="wrap">
        <div className="news-grid">
          {news.map((n) => (
            <Link className="news-card" key={n.slug} href={`/news/${n.slug}`}>
              <span className="eyebrow">{n.event}</span>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
              <span className="text-link">Read story ↗</span>
            </Link>
          ))}
        </div>
        <section className="prose">
          <h2>From the company archive</h2>
          <h3>Shipping, containers and food supply</h3>
          <p>
            The company’s website shares a discussion about shortages of
            shipping capacity and containers, and the potential effects on the
            food supply chain.
          </p>
          <TextLink href="https://www.facebook.com/watch/?v=233237548547663">
            Watch the archived discussion
          </TextLink>
        </section>
      </div>
    </>
  );
}
