import Link from "next/link";
import Image from "next/image";
import { categories, company, corporateRoutes } from "@/lib/content";
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Link href="/" className="footer-brand">
            <Image
              src="/original/images/logo1.png"
              width={170}
              height={82}
              alt="Jadli Foods and Mansa"
            />
          </Link>
          <p>
            Jadli Foods (India) Pvt. Ltd.
            <br />
            Manufacturing and export since 1999.
          </p>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`tel:${company.tel}`}>{company.phone}</a>
        </div>
        <div>
          <h3>Explore</h3>
          {corporateRoutes.map((r) => (
            <Link href={`/${r.slug}`} key={r.slug}>
              {r.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Our products</h3>
          {categories.map((c) => (
            <Link href={`/products/category/${c.slug}`} key={c.slug}>
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Find us</h3>
          <p>{company.name}</p>
          <p>{company.address}</p>
          <Link href="/contact">All locations ↗</Link>
          <a
            href="https://www.facebook.com/jadlifoodsindia"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>
          <a
            href="https://www.linkedin.com/company/jadlifoods/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://www.instagram.com/jadlifoods_mansa/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
          <a
            href="https://www.youtube.com/watch?v=MqdjtbDBFck"
            target="_blank"
            rel="noreferrer"
          >
            Company film ↗
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <Link href="/privacy">Privacy & enquiries</Link>
        <span>Established in 1999</span>
      </div>
    </footer>
  );
}
