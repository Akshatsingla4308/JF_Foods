import { newsArchive } from "./news-archive";
import { productDetails, extraProducts } from "./product-details";
export const origin = "https://www.jadlifoods.com";
export const asset = (path: string) => `${origin}/${path}`;
export const company = {
  name: "Jadli Foods (India) Pvt. Ltd.",
  email: "salesandmarketing@jadlifoods.net",
  phone: "+91-11-27555459 / 60 / 61",
  tel: "+911127555459",
  address:
    "219, R. G. Complex-II, Plot No. 5, Sector-14, Rohini, Delhi-110085, India",
  factory:
    "Delhi Dehradun National Highway, Bhagwanpur, Roorkee, Uttarakhand, India",
  subsidiary:
    "Sujatha Nagar, Konnereddy Village, Erracheruvupalli Post, Puthalapattu Mandal, Chittoor District, Andhra Pradesh 517124, India",
};
export const categories = [
  {
    slug: "fruit-pulp",
    name: "Fruit pulps & concentrates",
    short: "The essence of real fruit.",
    description:
      "Explore mango, guava, tropical fruit pulps, purees and concentrates for the food and beverage industry.",
    image: "products/Alphonso-Mango.png",
    source: "Fruit-Pulp-Concentrates.php",
  },
  {
    slug: "frozen-iqf",
    name: "Frozen foods & IQF",
    short: "Freshness, beautifully preserved.",
    description:
      "Individually quick frozen fruit, including Alphonso and Totapuri mango dices and red papaya pieces. Explore the published physical, chemical and microbiological specifications.",
    image: "images/11.jpg",
    source: "Frozen-Foods.php",
  },
  {
    slug: "bakery",
    name: "Bakery ingredients",
    short: "Made for your next creation.",
    description:
      "Fruit jams, tutti frutti and sesame seeds for bakery applications.",
    image: "products/Tutti-Frutti.png",
    source: "Bakery-Ingredient.php",
  },
  {
    slug: "processed",
    name: "Processed foods",
    short: "A world of flavour.",
    description:
      "Pickles, squash drinks, tomato sauce and canned fruits for domestic and international markets.",
    image: "products/Canned-Foods.png",
    source: "Processed-Foods-and-Vegetables.php",
  },
  {
    slug: "mansa",
    name: "Mansa FMCG",
    short: "Good food. Everyday joy.",
    description:
      "Discover the Mansa range of fruit jams, pickles, sauces, squashes, syrups and canned foods for retail and food service.",
    image: "images/food-image-5.png",
    source: "Fruit-Jams.php",
  },
];
export type Product = {
  slug: string;
  name: string;
  categories: string[];
  description: string;
  image?: string;
  source: string;
  specs?: Record<string, string>;
  packaging?: string[];
  varieties?: string[];
  documents?: { name: string; url: string }[];
};
const pulp = (name: string, source: string, image?: string): Product => ({
  slug: name.toLowerCase().replaceAll(" ", "-"),
  name,
  categories: ["fruit-pulp"],
  description: `${name} is part of Jadli Foods’ fruit pulp and concentrate range. Contact our team to discuss your application and request the relevant technical documentation.`,
  image,
  source,
});
const baseProducts: Product[] = [
  {
    ...pulp(
      "Alphonso Mango Pulp",
      "Alphonso-Mango-Pulp.php",
      "products/Alphonso-Mango.png",
    ),
    description:
      "Selected Alphonso mangoes are processed through aseptic and canning sections to preserve their characteristic colour, aroma and sweet flavour. The pulp contains no additives.",
    specs: {
      "T.S.S.": "Minimum 16° Brix",
      "Acidity (as C/A)": "Minimum 0.5%",
      pH: "3.5–4.0",
      "Sieve size": "1/32 inch",
      Additives: "Nil",
      "Pesticide residue": "Absent",
      Appearance: "Homogeneous liquid",
      Coliform: "Nil",
      TBC: "<10 CFU/g",
      Pathogens: "Nil",
      Yeast: "<10 CFU/g",
      Moulds: "<5 CFU/g",
    },
  },
  pulp("Totapuri Mango Concentrate", "Fruit-Pulp-Concentrates.php"),
  pulp("Neelam Mango Concentrate", "Fruit-Pulp-Concentrates.php"),
  pulp("Sindhura Mango Puree", "Fruit-Pulp-Concentrates.php"),
  pulp("Tomato Paste", "Tomato-Paste.php"),
  pulp("Guava Pulp", "Guava-Pulp.php", "products/Guava-Pulp.png"),
  pulp("Pineapple Pulp", "Fruit-Pulp-Concentrates.php"),
  pulp("Tamarind Concentrate", "Tamarind-Concentrate.php"),
  pulp("Litchi Pulp", "Litchi-Pulp.php"),
  pulp("Apricot Pulp", "Apricot-Pulp.php"),
  pulp("Banana Puree", "Banana-Puree.php"),
  pulp("Guava Concentrate", "Guava-Concentrate.php", "products/Guava-Pulp.png"),
  pulp("Red Papaya Puree", "Fruit-Pulp-Concentrates.php"),
  pulp("Red Papaya Concentrate", "Fruit-Pulp-Concentrates.php"),
  ...["Alphonso Mango Dices", "Totapuri Mango Dices", "Red Papaya Pieces"].map(
    (name, i): Product => ({
      slug: name.toLowerCase().replaceAll(" ", "-"),
      name,
      categories: ["frozen-iqf"],
      source: "IQF-Product-Specifications.php",
      description:
        "Individually quick frozen fruit, processed to retain its characteristic taste and flavour. Available in multiple dice sizes.",
      specs: {
        Colour: i === 2 ? "Clean, uniform red papaya" : "Bright yellow",
        "Taste / flavour":
          i === 2 ? "Typical semi-ripe papaya" : "Typical ripe mango",
        "Dice / chunk size": "6 × 6 mm / 10 × 10 mm / 15 × 15 mm",
        "Foreign matter": "Nil",
        "Rotten / mouldy fruit": "Nil",
        Style: "Frozen",
        Preservation: "Freezing",
        Brix: i === 2 ? "Minimum 8°" : "Minimum 9°",
        Acidity: i === 2 ? "0.10–0.24%" : "0.8–1.6%",
        pH: i === 2 ? "4.5–5.0" : "3.5–4.0",
        "Additives / preservatives": "Nil",
        "Total plate count": "<10,000 CFU/g",
        "Yeast and mould count": "<1,000 CFU/g",
        Coliforms: "Absent",
        "Insect / rodent / pest": "Nil",
        ...(i !== 2
          ? { Texture: "Firm before thawing", Blemish: "Maximum 5 / 10 kg" }
          : { Maturity: "Semi-ripe" }),
      },
    }),
  ),
  {
    slug: "fruit-jams",
    name: "Fruit Jams",
    categories: ["mansa", "bakery"],
    source: "Fruit-Jams.php",
    image: "images/food-image-5.png",
    description:
      "Mansa fruit jams are made with selected fruits under hygienic processing and quality controls. Enjoy them with bread and chapattis, or use them in custards and puddings.",
    varieties: [
      "Mix Fruit",
      "Mango",
      "Apricot",
      "Strawberry",
      "Pineapple",
      "Apple",
      "Raspberry",
      "Fig",
      "Plum",
    ],
    packaging: [
      "200 g × 12 glass bottles",
      "500 g × 12 glass bottles",
      "1 kg × 12 HDPE jars",
      "5 kg × 4 HDPE jars",
      "4 kg × 6 cans",
      "15 kg × 2 pails",
      "15 g × 200 sachets × 4 inner boxes",
    ],
  },
  {
    slug: "tutti-frutti",
    name: "Tutti Frutti",
    categories: ["bakery"],
    source: "Bakery-Ingredient.php",
    description:
      "Dried papaya tutti frutti from the Jadli Foods bakery ingredient range.",
  },
  {
    slug: "sesame-seeds",
    name: "Sesame Seeds",
    categories: ["bakery"],
    source: "Bakery-Ingredient.php",
    description:
      "Hulled sesame seeds, grown in Gujarat and supplied as part of the company’s agro commodity and bakery ingredient range.",
  },
  {
    slug: "pickles-and-chutney",
    name: "Pickles & Chutney",
    categories: ["mansa", "processed"],
    source: "Pickles-and-Chutney.php",
    description:
      "The Mansa pickle range includes mixed pickle and green chilli pickle, featured on the company website. Ask our team for the current chutney selection and packaging options.",
    varieties: ["Mixed Pickle", "Green Chilli Pickle"],
  },
  ...["Ketchup", "Sauces", "Vinegar", "Squash", "Syrup"].map(
    (name, i): Product => ({
      slug: name.toLowerCase(),
      name,
      categories: ["mansa", "processed"],
      source: "Ketchup-Sauces-Vinegar-Squash-and-Syrup.php",
      description: [
        "Sweet and tangy Mansa tomato ketchup, made with tomatoes, spices and condiments.",
        "Mansa sauces accompany snacks, noodles and pizza. Explore the published selection below.",
        "Mansa vinegar is available in white and black varieties.",
        "Fruit squash drinks from the Mansa range, available in orange, litchi and lemon.",
        "Mansa rose and khus syrups for refreshing drinks.",
      ][i],
      varieties: [
        ["Tomato Ketchup"],
        ["Green Chilli", "Red Chilli", "Soya", "Hot and Sweet"],
        ["White", "Black"],
        ["Orange", "Litchi", "Lemon"],
        ["Rose", "Khus"],
      ][i],
      packaging:
        i > 2
          ? ["750 ml × 12 bottles per carton"]
          : [
              "1 kg × 12 bottles per carton",
              "700 g × 12 bottles per carton",
              "500 g × 12 bottles per carton",
              "200 g × 24 bottles per carton",
              "650 ml × 12 bottles per carton",
              "180 ml × 24 bottles per carton",
            ],
    }),
  ),
  {
    slug: "canned-foods",
    name: "Canned Foods",
    categories: ["mansa", "processed"],
    source: "Canned-Foods.php",
    description:
      "Mansa canned foods are prepared with raw materials that are selected, sorted and graded during processing. The range spans fruit pulps, fruit in syrup, vegetables and traditional preserves.",
    varieties: [
      "Alphonso Mango Pulp",
      "Totapuri Mango Pulp",
      "Guava Pulp",
      "Sweetened Alphonso Mango Pulp",
      "Sweetened Kesar Mango Pulp",
      "Sweetened Dusseheri Mango Pulp",
      "Fruit Cocktail",
      "Pineapple Slice in Syrup",
      "Tomato Puree",
      "Alphonso Mango Slice in Syrup",
      "Fruit Titbits",
      "Amla Murabba",
      "Apple Murabba",
      "Sarson Ka Saag",
    ],
    packaging: ["6 cans × 3.1 kg", "6 cans × 850 g", "12 cans × 450 g"],
  },
];
export const catalogues = [
  {
    name: "Mansa · FMCG & HORECA",
    description: "Explore the consumer and food service range.",
    url: asset("pdf/Mansa%20Catalogue.pdf"),
    size: "Approximately 121 MB",
  },
  {
    name: "International catalogue",
    description: "Discover the range for international buyers.",
    url: asset("pdf/International%20Catalogue.pdf"),
    size: "Approximately 274 MB",
  },
];
const featuredNews = [
  {
    slug: "innovation-in-food-aahar-2026",
    title: "Innovation in Food Award",
    event: "AAHAR 2026",
    text: "Jadli Foods reports receiving the Innovation in Food award at AAHAR 2026, recognising its work in product innovation and food processing.",
    image: "news/Innovation%20in%20Food%20Award.jpeg",
  },
  {
    slug: "krishi-vikram-2025",
    title: "Best Food Processing Enterprise",
    image: "news/Award%20photo.JPG",
    event: "Krishi Vikram 2025",
    text: "The company reports receiving the Best Food Processing Enterprise award at Krishi Vikram 2025, recognising its farmer partnerships and contribution to food processing.",
  },
];
export const corporateRoutes = [
  { slug: "about", name: "Our story", source: "about-jadlifoods.php" },
  { slug: "manufacturing", name: "Manufacturing", source: "workshop.php" },
  {
    slug: "certifications",
    name: "Quality & certifications",
    source: "certification.php",
  },
  { slug: "catalogues", name: "Catalogues", source: "" },
  { slug: "news", name: "News & events", source: "news.php" },
  { slug: "gallery", name: "Gallery", source: "gallery.php" },
  { slug: "contact", name: "Contact us", source: "contact-us.php" },
];

export const products: Product[] = [
  ...baseProducts.map((p) => ({ ...p, ...productDetails[p.slug] })),
  ...extraProducts,
];

export const news: {
  slug: string;
  title: string;
  event: string;
  text: string;
  image?: string;
}[] = [...featuredNews, ...newsArchive];
