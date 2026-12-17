"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Search, X } from "lucide-react";
import { products, categories, type Product } from "@/lib/content";
import { matches } from "@/lib/discovery";
import { ProductCard } from "./ui";

function specifications(p: Product) {
  const rows: Record<string, string> = {};
  for (const [label, value] of Object.entries(p.specs || {})) {
    const key =
      label === "T.S.S." ||
      label === "Brix" ||
      label === "T.S.S. (both)" ||
      label === "Brix at 20°C"
        ? "Soluble solids"
        : label;
    rows[key] = key === label ? value : label + " · " + value;
  }
  if (p.varieties?.length) rows["Varieties"] = p.varieties.join(", ");
  if (p.packaging?.length) rows["Packing options"] = p.packaging.join(" · ");
  return rows;
}
function Comparison({
  selection,
  clear,
}: {
  selection: Product[];
  clear: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const columns = selection.map(specifications);
  const rows = Array.from(new Set(columns.flatMap((c) => Object.keys(c))));
  const names = selection.map((p) => p.name).join(", ");
  return (
    <>
      <div className="compare-bar">
        <div aria-live="polite">
          {selection.length === 1
            ? "Select one more product"
            : selection.length + " products selected"}
          <small>{names}</small>
        </div>
        <button onClick={clear} className="reset">
          Clear
        </button>
        <button
          className="button"
          disabled={selection.length < 2}
          onClick={() => ref.current?.showModal()}
        >
          Compare <ArrowRight size={17} />
        </button>
      </div>
      <dialog
        ref={ref}
        className="comparison"
        aria-labelledby="compare-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="compare-box">
          <div>
            <h2 id="compare-title">Compare products</h2>
            <button
              aria-label="Close comparison"
              onClick={() => ref.current?.close()}
            >
              <X />
            </button>
          </div>
          <p>
            Values are from the published product sheets. A dash means the
            information isn’t listed.
          </p>
          <div
            className="compare-scroll"
            tabIndex={0}
            role="region"
            aria-label="Product specifications"
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  {selection.map((p) => (
                    <th scope="col" key={p.slug}>
                      <Link href={"/products/" + p.slug}>{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    {columns.map((col, i) => (
                      <td key={selection[i].slug}>{col[row] || "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link
            href={"/contact?product=" + encodeURIComponent(names)}
            className="button"
          >
            Request a quote <ArrowRight size={17} />
          </Link>
        </div>
      </dialog>
    </>
  );
}
export function Catalogue({ category }: { category?: string }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(category || "all");
  const [selection, setSelection] = useState<Product[]>([]);
  const filtered = products.filter(
    (p) =>
      (filter === "all" || p.categories.includes(filter)) && matches(p, query),
  );
  return (
    <div className="wrap directory">
      <div className="catalogue-tools">
        <label className="search-field">
          <Search size={19} />
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or flavours"
          />
        </label>
        <label>
          <span className="sr-only">Filter category</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="catalogue-status">
        <p aria-live="polite" className="result-count">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
          {query.trim() ? " matching “" + query.trim() + "”" : ""}
        </p>
        <span>Compare up to three products</span>
      </div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map((p) => {
            const selected = selection.some((s) => s.slug === p.slug);
            return (
              <article className="listing" key={p.slug}>
                <ProductCard product={p} />
                <button
                  type="button"
                  className="compare-pick"
                  aria-label={"Compare " + p.name}
                  aria-pressed={selected}
                  disabled={!selected && selection.length === 3}
                  onClick={() =>
                    setSelection((old) =>
                      selected
                        ? old.filter((s) => s.slug !== p.slug)
                        : old.length < 3
                          ? [...old, p]
                          : old,
                    )
                  }
                >
                  {selected ? <Check size={15} /> : <Plus size={15} />}
                  {selected ? "Selected" : "Compare"}
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No matching products</h2>
          <p>Try a different fruit or widen your search.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      {selection.length > 0 && (
        <Comparison selection={selection} clear={() => setSelection([])} />
      )}
    </div>
  );
}
