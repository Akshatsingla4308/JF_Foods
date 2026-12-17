import Link from "next/link";
import { notFound } from "next/navigation";
import { products, categories, asset } from "@/lib/content";
import { Photo } from "@/components/photo";
import { Button, ProductCard } from "@/components/ui";
import { metadata as meta } from "@/lib/seo";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return p ? meta(p.name, p.description, `/products/${slug}`) : {};
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  const c = categories.find((c) => c.slug === p.categories[0])!;
  const related = products
    .filter(
      (x) =>
        x.slug !== slug && x.categories.some((c) => p.categories.includes(c)),
    )
    .slice(0, 3);
  return (
    <>
      <div className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/products">Products</Link>
          <span>/</span>
          <Link href={`/products/category/${c.slug}`}>{c.name}</Link>
          <span>/</span>
          <span aria-current="page">{p.name}</span>
        </nav>
        <section className="product-detail">
          <div className="detail-image">
            {p.image ? (
              <Photo src={p.image} alt={p.name} fit="contain" priority />
            ) : (
              <span className="product-wordmark">
                JADLI<span>FOODS</span>
              </span>
            )}
          </div>
          <div className="detail-copy">
            <span className="eyebrow">{c.name}</span>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            {p.varieties && (
              <>
                <h2 className="sr-only">Available varieties</h2>
                <div className="tag-list">
                  {p.varieties.map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </div>
              </>
            )}
            <div className="actions">
              <Button href={`/contact?product=${encodeURIComponent(p.name)}`}>
                Request a quote
              </Button>
              <Button href="/catalogues" secondary>
                View catalogues
              </Button>
            </div>
          </div>
        </section>
        <section className="spec-layout">
          <div>
            <h2>
              {p.specs ? "Product specifications" : "Discuss your requirements"}
            </h2>
            {p.specs ? (
              <table className="spec-table">
                <caption className="sr-only">
                  Published specifications for {p.name}
                </caption>
                <tbody>
                  {Object.entries(p.specs).map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>
                Tell us your application, destination and quantity. Our team can
                help with current availability, technical documentation and
                suitable packing options.
              </p>
            )}
            <a
              className="source-link"
              href={asset(p.source)}
              target="_blank"
              rel="noreferrer"
            >
              Published product information ↗
            </a>
          </div>
          <div>
            {p.packaging && (
              <>
                <h2>Packaging</h2>
                <ul className="pack-list">
                  {p.packaging.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="note">
                  Published packing options. Confirm suitability and
                  availability with our team when requesting a quotation.
                </p>
              </>
            )}
            <h2>For your next order</h2>
            <p>
              Share your product, volume and delivery requirements with our
              sales team.
            </p>
            <div className="actions" style={{ marginTop: 24 }}>
              <Button href={`/contact?product=${encodeURIComponent(p.name)}`}>
                Enquire about {p.name}
              </Button>
            </div>
            {p.documents?.map((d) => (
              <a className="source-link" key={d.url} href={d.url}>
                {d.name}
              </a>
            ))}
          </div>
        </section>
        <div className="section-top">
          <h2>Explore related products.</h2>
        </div>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
