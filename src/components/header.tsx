"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Search,
  ArrowRight,
} from "lucide-react";
import { categories, products } from "@/lib/content";
import { OrchardMark, RangeIcon } from "./marks";
import { matches } from "@/lib/discovery";

export function Header() {
  const [open, setOpen] = useState<"products" | "company" | null>(null);
  const [mobile, setMobile] = useState(false);
  const [term, setTerm] = useState("");
  const path = usePathname();
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  function close() {
    setOpen(null);
    setMobile(false);
    dialog.current?.close();
  }
  function search() {
    setTerm("");
    setOpen(null);
    setMobile(false);
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function away(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search();
      }
    }
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", shortcut);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", shortcut);
    };
  }, []);
  const results = term.trim()
    ? products.filter((p) => matches(p, term)).slice(0, 7)
    : [
        "alphonso-mango-pulp",
        "guava-concentrate",
        "totapuri-mango-dices",
        "fruit-jams",
      ].map((s) => products.find((p) => p.slug === s)!);
  return (
    <header
      className="site-header"
      ref={root}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (dialog.current?.open) {
          e.preventDefault();
          dialog.current.close();
          return;
        }
        if (open) {
          root.current
            ?.querySelector<HTMLButtonElement>(
              '[aria-expanded="true"][data-drop]',
            )
            ?.focus();
          setOpen(null);
        } else {
          setMobile(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Link
          className="brand"
          href="/"
          onClick={close}
          aria-label="Jadli Foods home"
        >
          <OrchardMark />
          <span>Jadli Foods</span>
        </Link>
        <nav
          aria-label="Main navigation"
          id="main-navigation"
          className={mobile ? "open" : ""}
        >
          <Link
            href="/"
            onClick={close}
            aria-current={path === "/" ? "page" : undefined}
          >
            Home
          </Link>
          <div className="nav-drop">
            <button
              data-drop
              aria-expanded={open === "products"}
              aria-controls="product-menu"
              onClick={() => setOpen(open === "products" ? null : "products")}
            >
              Products <ChevronDown size={14} />
            </button>
            {open === "products" && (
              <div id="product-menu" className="drop-panel product-panel">
                <Link className="all-link" href="/products" onClick={close}>
                  All products <ArrowRight size={17} />
                </Link>
                {categories.map((c, i) => (
                  <Link
                    href={
                      i === 4
                        ? "/mansa"
                        : i === 1
                          ? "/frozen-foods"
                          : "/products/category/" + c.slug
                    }
                    key={c.slug}
                    onClick={close}
                  >
                    <RangeIcon index={i} />
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="nav-drop">
            <button
              data-drop
              aria-expanded={open === "company"}
              aria-controls="company-menu"
              onClick={() => setOpen(open === "company" ? null : "company")}
            >
              Company <ChevronDown size={14} />
            </button>
            {open === "company" && (
              <div className="drop-panel" id="company-menu">
                {[
                  ["about", "Our story"],
                  ["manufacturing", "Manufacturing"],
                  ["certifications", "Quality & certifications"],
                  ["gallery", "Gallery"],
                  ["news", "News & events"],
                ].map(([slug, label]) => (
                  <Link href={"/" + slug} key={slug} onClick={close}>
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/mansa"
            onClick={close}
            aria-current={path === "/mansa" ? "page" : undefined}
          >
            Mansa
          </Link>
          <Link
            href="/contact"
            onClick={close}
            aria-current={path === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
          <Link className="mobile-catalogues" href="/contact" onClick={close}>
            Request a quote
          </Link>
          <Link
            className="mobile-catalogues"
            href="/catalogues"
            onClick={close}
          >
            Catalogues
          </Link>
        </nav>
        <div className="header-actions">
          <button
            aria-label="Search products"
            title="Search products (Ctrl+K)"
            onClick={search}
          >
            <Search size={21} strokeWidth={1.7} />
          </button>
          <Link href="/contact" className="button" onClick={close}>
            Request a quote <ArrowUpRight size={17} />
          </Link>
          <button
            ref={menu}
            aria-controls="main-navigation"
            aria-expanded={mobile}
            className="mobile-toggle"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpen(null);
              setMobile(!mobile);
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <dialog
        className="finder"
        ref={dialog}
        aria-label="Product finder"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="finder-box">
          <div className="finder-input">
            <Search size={24} />
            <input
              ref={input}
              aria-label="Search the catalogue"
              placeholder="Search by fruit, product or flavour"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter")
                  dialog.current
                    ?.querySelector<HTMLAnchorElement>(".finder-results a")
                    ?.click();
              }}
            />
            <button onClick={close} aria-label="Close search">
              <X />
            </button>
          </div>
          <p className="eyebrow" aria-live="polite">
            {term.trim()
              ? results.length
                ? "Matching products"
                : "No matching products"
              : "Popular products"}
          </p>
          <div className="finder-results">
            {results.map((p) => (
              <Link href={"/products/" + p.slug} key={p.slug} onClick={close}>
                {p.name}
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
          <Link className="text-link" href="/products" onClick={close}>
            Browse the catalogue <ArrowRight size={17} />
          </Link>
        </div>
      </dialog>
    </header>
  );
}
