import Link from "next/link";
import { ArrowUpRight, ArrowRight, Play } from "lucide-react";
import { Harvest } from "@/components/harvest";
import { RangeIcon } from "@/components/marks";
import { Photo } from "@/components/photo";
import { EnquiryCTA, TextLink } from "@/components/ui";
import { categories, news } from "@/lib/content";
import { metadata as meta } from "@/lib/seo";
export const metadata = meta(
  "Indian fruit pulps, concentrates & frozen fruit",
  "Browse Indian fruit ingredients, bakery supplies and Mansa foods from Jadli Foods. Find specifications, compare formats and request a quote.",
  "/",
);
const rangeNames = [
  "Pulps & concentrates",
  "Frozen fruit & IQF",
  "Bakery ingredients",
  "Processed foods",
  "Mansa",
];
const steps = [
  [
    "Orchards",
    "Fruit selection",
    "Agronomists work with growers in regions including Ratnagiri, Krishnagiri and Chittoor. Fruit is checked for ripeness before processing.",
    "images/why-choose-bg.jpg",
    "Ripe mangoes on a tree",
  ],
  [
    "Processing",
    "Sorting and pulping",
    "At the plant, each variety takes a different route. Mangoes are washed and sorted before the pulp is separated from the skin and stone.",
    "images/team1.jpg",
    "Staff sorting fruit at the processing line",
  ],
  [
    "Quality",
    "Checking each batch",
    "Soluble solids, acidity and pH help our food technologists check the consistency of a pulp. See the specifications on each product page.",
    "factory/11.jpg",
    "Quality testing in the Jadli laboratory",
  ],
  [
    "Packing",
    "Ready for dispatch",
    "Aseptic bags in steel drums, cans and food-service packs serve different needs. Ask about pack sizes and loading quantities for your destination.",
    "images/Infrastructure2.jpg",
    "Drums stacked inside a Jadli packing facility",
  ],
];
export default function Home() {
  return (
    <>
      <Harvest />
      <nav className="range-bar" aria-label="Product collections">
        <div className="wrap">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={
                i === 4
                  ? "/mansa"
                  : i === 1
                    ? "/frozen-foods"
                    : "/products/category/" + c.slug
              }
            >
              <RangeIcon index={i} />
              <span>{rangeNames[i]}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </nav>
      <section className="wrap field-section">
        <div className="section-top">
          <div>
            <span className="eyebrow">A closer look</span>
            <h2>
              One mango, <em>three ways.</em>
            </h2>
          </div>
          <TextLink href="/products">All products</TextLink>
        </div>
        <div className="formats">
          {[
            [
              "Pulp",
              "alphonso-mango-pulp",
              "images/1.jpg",
              "Alphonso mango pulp",
              "A smooth base for fruit drinks and desserts.",
            ],
            [
              "Concentrate",
              "totapuri-mango-concentrate",
              "images/7.jpg",
              "Totapuri mango concentrate",
              "A thicker ingredient with a minimum of 28% soluble solids.",
            ],
            [
              "Frozen dice",
              "totapuri-mango-dices",
              "images/11.jpg",
              "IQF Totapuri mango",
              "Individual pieces in 6, 10 and 15 mm cuts.",
            ],
          ].map(([title, slug, src, alt, desc]) => (
            <Link href={"/products/" + slug} key={slug}>
              <div className="format-image">
                <Photo src={src} alt={alt} />
              </div>
              <h3>
                {title}
                <ArrowUpRight />
              </h3>
              <p>{desc}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="journey">
        <div className="wrap journey-grid">
          <div>
            <span className="eyebrow">Inside Jadli Foods</span>
            <h2>
              From the <em>orchard</em>
              <br />
              to the drum.
            </h2>
            <p>
              We’ve been processing Indian fruit since 1999. Follow a mango
              through our plant, from the first ripeness check to packing for
              export.
            </p>
            <div className="story-links">
              <TextLink href="/about">Our story</TextLink>
              <a
                className="book-link"
                href="https://www.youtube.com/watch?v=MqdjtbDBFck"
                target="_blank"
                rel="noreferrer"
              >
                <Play size={15} fill="currentColor" /> Company film
              </a>
            </div>
          </div>
          <div className="journey-notes">
            {steps.map(([label, title, text, src, alt], i) => (
              <details key={title} name="process" open={i === 1}>
                <summary>
                  <span>0{i + 1}</span>
                  {label}
                  <span aria-hidden="true">+</span>
                </summary>
                <div>
                  <div className="process-photo">
                    <Photo src={src} alt={alt} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </details>
            ))}
            <TextLink href="/manufacturing">Tour the facilities</TextLink>
          </div>
        </div>
      </section>
      <section className="wrap pantry">
        <div className="pantry-pictures">
          <div>
            <Photo
              src="images/food-image-1.png"
              fit="contain"
              alt="Mansa mixed pickle"
            />
          </div>
          <div>
            <Photo
              src="images/food-image-5.png"
              fit="contain"
              alt="Mansa mixed fruit jam"
            />
          </div>
        </div>
        <div>
          <span className="eyebrow">Mansa by Jadli Foods</span>
          <h2>
            For the <em>pantry.</em>
          </h2>
          <p>
            Mixed fruit jam for toast, mango pickle for a paratha, and rose
            syrup for a cold glass of milk. Browse retail and food-service packs
            from Mansa.
          </p>
          <Link href="/mansa" className="button">
            Explore Mansa <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="credentials">
        <div className="wrap">
          <div>
            <span className="eyebrow">Food safety</span>
            <h2>Quality &amp; certifications</h2>
            <TextLink href="/certifications">View documents</TextLink>
          </div>
          <div className="accreditations">
            {["FSSC 22000", "Fssai", "Apeda", "Kosher Check"].map((name) => (
              <div key={name}>
                <Photo
                  src={"logo/" + encodeURIComponent(name) + "%20Logo.png"}
                  alt={name}
                  fit="contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap updates">
        <div className="section-top">
          <div>
            <span className="eyebrow">Jadli journal</span>
            <h2>News &amp; events</h2>
          </div>
          <TextLink href="/news">View archive</TextLink>
        </div>
        {news.slice(0, 2).map((n, i) => (
          <Link href={"/news/" + n.slug} key={n.slug}>
            <div>
              <Photo
                src={n.image || "news/Award%20photo.JPG"}
                alt={n.title}
                fit={i === 0 ? "cover" : "contain"}
              />
            </div>
            <span>{n.event}</span>
            <h3>{n.title}</h3>
            <ArrowUpRight />
          </Link>
        ))}
      </section>
      <EnquiryCTA />
    </>
  );
}
