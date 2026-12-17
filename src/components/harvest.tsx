"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";

const plates = [
  {
    fruit: "Alphonso mango",
    product: "alphonso-mango-pulp",
    note: "Alphonso mangoes with a freshly cut cheek and green leaves",
  },
  {
    fruit: "Pink guava",
    product: "guava-pulp",
    note: "Pink guavas on the branch and cut into wedges",
  },
  {
    fruit: "Red papaya",
    product: "red-papaya-puree",
    note: "Red papaya with black seeds and papaya cubes",
  },
];

export function Harvest() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const step = (by: number) =>
    setIndex((n) => (n + by + plates.length) % plates.length);
  const item = plates[index];
  return (
    <section
      className="harvest"
      aria-label="Fruit collection"
      aria-roledescription="carousel"
    >
      <div className="wrap harvest-inner">
        <div className="harvest-copy">
          <div className="kicker">
            <span /> Food manufacturers &amp; exporters <b>·</b> Est. 1999
          </div>
          <h1>
            Indian fruit,
            <br />
            <em>in every form.</em>
          </h1>
          <p>
            From Alphonso mango pulp to quick-frozen papaya, we process India’s
            harvest for food and beverage makers around the world.
          </p>
          <div className="harvest-actions">
            <Link className="button" href="/products">
              Explore products <ArrowRight size={18} />
            </Link>
            <Link className="book-link" href="/catalogues">
              <BookOpen size={19} strokeWidth={1.6} /> View catalogues
            </Link>
          </div>
        </div>
        <div
          className="plate-art"
          onTouchStart={(e) => {
            start.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (start.current === null) return;
            const delta = e.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 55) step(delta < 0 ? 1 : -1);
            start.current = null;
          }}
        >
          <div className={"plate-frame fruit-" + index} key={index}>
            <Image
              src={
                index === 0
                  ? "/orchard/alphonso.webp"
                  : "/orchard/fruit-plates.webp"
              }
              alt={item.note}
              width={index === 0 ? 1536 : 1086}
              height={index === 0 ? 1024 : 1448}
              unoptimized
              priority={index === 0}
              draggable={false}
            />
          </div>
        </div>
        <div className="plate-nav">
          <button
            type="button"
            aria-label="Previous fruit"
            onClick={() => step(-1)}
          >
            <ArrowLeft size={18} />
          </button>
          <button type="button" aria-label="Next fruit" onClick={() => step(1)}>
            <ArrowRight size={18} />
          </button>
          <div className="page-line" aria-hidden="true">
            <span style={{ transform: "translateX(" + index * 100 + "%)" }} />
          </div>
          <div aria-live="polite" aria-atomic="true">
            <Link href={"/products/" + item.product}>
              <span>Fig. 0{index + 1}</span> {item.fruit}{" "}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
