import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Photo } from "./photo";
import { type Product, categories } from "@/lib/content";
export function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={`button ${secondary ? "secondary" : ""}`} href={href}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="page-heading wrap">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </section>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link
      href={`/products/${p.slug}`}
      className={`product-card ${!p.image ? "text-product" : ""}`}
    >
      <div className="product-visual">
        {p.image ? (
          <Photo src={p.image} alt={p.name} fit="contain" />
        ) : (
          <>
            <span className="product-wordmark">
              JADLI<span>FOODS</span>
            </span>
            <span className="product-type">
              {categories.find((c) => c.slug === p.categories[0])?.name}
            </span>
          </>
        )}
        <span className="round-arrow">
          <ArrowUpRight size={21} aria-hidden="true" />
        </span>
      </div>
      <div className="product-info">
        <span className="eyebrow">
          {categories.find((c) => c.slug === p.categories[0])?.name}
        </span>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
      </div>
    </Link>
  );
}
export function EnquiryCTA() {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <div>
          <span className="eyebrow">CONTACT OUR SALES TEAM</span>
          <h2>
            Which ingredient
            <br />
            are you looking for?
          </h2>
        </div>
        <Button href="/contact">Request a quote</Button>
      </div>
    </section>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
