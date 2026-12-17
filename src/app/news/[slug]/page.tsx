import { notFound } from "next/navigation";
import { news } from "@/lib/content";
import { PageHeading, TextLink } from "@/components/ui";
import { Photo } from "@/components/photo";
import { metadata as meta } from "@/lib/seo";
export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = news.find((n) => n.slug === slug);
  return n ? meta(n.title, n.text, `/news/${slug}`) : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = news.find((n) => n.slug === slug);
  if (!n) notFound();
  return (
    <>
      <PageHeading eyebrow={n.event} title={n.title} />
      <article className="wrap prose">
        {n.image && (
          <div className="news-detail-image">
            <Photo
              src={n.image}
              alt={`${n.title} at ${n.event}`}
              fit="contain"
            />
          </div>
        )}
        <p>{n.text}</p>
        <p className="note">
          Company update published on the Jadli Foods website.
        </p>
        <TextLink href="/news">Back to news & events</TextLink>
      </article>
    </>
  );
}
