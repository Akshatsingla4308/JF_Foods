import { notFound } from "next/navigation";
import { categories } from "@/lib/content";
import { Catalogue } from "@/components/catalogue";
import { PageHeading, EnquiryCTA } from "@/components/ui";
import { metadata as meta } from "@/lib/seo";
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = categories.find((c) => c.slug === slug);
  return c ? meta(c.name, c.description, `/products/category/${slug}`) : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = categories.find((c) => c.slug === slug);
  if (!c) notFound();
  return (
    <>
      <PageHeading
        eyebrow="OUR PRODUCT WORLD"
        title={c.name}
        description={c.description}
      />
      <Catalogue category={slug} />
      <EnquiryCTA />
    </>
  );
}
