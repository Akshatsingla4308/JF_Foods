import type { MetadataRoute } from "next";
import { products, categories, corporateRoutes, news } from "@/lib/content";
import { siteURL } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/products",
    "/mansa",
    "/frozen-foods",
    "/privacy",
    ...corporateRoutes.map((r) => `/${r.slug}`),
    ...categories.map((c) => `/products/category/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...news.map((n) => `/news/${n.slug}`),
  ].map((path) => ({
    url: new URL(path || "/", siteURL).href,
    changeFrequency: path === "/news" ? "monthly" : "yearly",
    priority: path === "" ? 1 : path.startsWith("/products/") ? 0.7 : 0.6,
  }));
}
