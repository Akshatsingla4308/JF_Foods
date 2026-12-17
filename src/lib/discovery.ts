import { categories, type Product } from "./content";

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function matches(product: Product, query: string) {
  const haystack = normalize(
    [
      product.name,
      product.description,
      ...(product.varieties || []),
      ...product.categories.map(
        (slug) => categories.find((c) => c.slug === slug)?.name,
      ),
      product.categories.includes("frozen-iqf")
        ? "IQF individually quick frozen dice"
        : "",
      product.slug === "litchi-pulp" ? "lychee" : "",
    ].join(" "),
  );
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}
