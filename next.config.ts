import type { NextConfig } from "next";
const legacy: Record<string, string> = {
  "/Tutti-Fruity.php": "/products/tutti-frutti",
  "/Hulled-Sesame-Seeds.php": "/products/sesame-seeds",
  "/Totapuri-Mango-Pulp.php": "/products/totapuri-mango-pulp",
  "/IQF-Product-Specifications-Mango.php": "/products/category/frozen-iqf",
  "/IQF-Product-Specifications-Papaya.php": "/products/red-papaya-pieces",
  "/index.php": "/",
  "/about-jadlifoods.php": "/about",
  "/Fruit-Pulp-Concentrates.php": "/products/category/fruit-pulp",
  "/Bakery-Ingredient.php": "/products/category/bakery",
  "/Processed-Foods-and-Vegetables.php": "/products/category/processed",
  "/Frozen-Foods.php": "/frozen-foods",
  "/IQF-Product-Specifications.php": "/products/category/frozen-iqf",
  "/workshop.php": "/manufacturing",
  "/certification.php": "/certifications",
  "/news.php": "/news",
  "/gallery.php": "/gallery",
  "/contact-us.php": "/contact",
  "/Alphonso-Mango-Pulp.php": "/products/alphonso-mango-pulp",
  "/Totapuri-Mango-Concentrate.php": "/products/totapuri-mango-concentrate",
  "/Neelam%20Mango%20Concentrate.php": "/products/neelam-mango-concentrate",
  "/Neelam Mango Concentrate.php": "/products/neelam-mango-concentrate",
  "/Sindhura-Mango-Puree.php": "/products/sindhura-mango-puree",
  "/Guava-Pulp.php": "/products/guava-pulp",
  "/Tomato-Paste.php": "/products/tomato-paste",
  "/Pineapple-Pulp.php": "/products/pineapple-pulp",
  "/Tamarind-Concentrate.php": "/products/tamarind-concentrate",
  "/Lichi-Pulp.php": "/products/litchi-pulp",
  "/Apricot-Pulp.php": "/products/apricot-pulp",
  "/Banana-Puree.php": "/products/banana-puree",
  "/Guava-Concentrate.php": "/products/guava-concentrate",
  "/Red-Papaya-Puree.php": "/products/red-papaya-puree",
  "/Red-Papaya-Concentrate.php": "/products/red-papaya-concentrate",
  "/Fruit-Jams.php": "/products/fruit-jams",
  "/Pickles-and-Chutney.php": "/products/pickles-and-chutney",
  "/Ketchup-Sauces-Vinegar-Squash-and-Syrup.php": "/mansa",
  "/Canned-Foods.php": "/products/canned-foods",
};
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.jadlifoods.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "www.jadlifoods.com",
        pathname: "/products/**",
      },
      {
        protocol: "https",
        hostname: "www.jadlifoods.com",
        pathname: "/news/**",
      },
    ],
  },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
