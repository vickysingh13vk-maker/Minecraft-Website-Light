export type Product = {
  slug: string;
  src: string;
  alt: string;
  tag: string;
  name: string;
  flavor: string;
  body: string;
  long: string;
  highlights: { k: string; v: string }[];
  bg: string;
  accent: string;
  details?: { k: string; v: string }[];
  features?: string[];
  nutrition?: { label: string; value: string; indent?: boolean }[];
  chips: string[];
  /** Intrinsic size of the can image (px). */
  imgW: number;
  imgH: number;
  /** Footnote shown under the details when a claim carries an asterisk. */
  sugarNote?: string;
};

export const sharedNutrition = [
  { label: "Energy", value: "57 kJ (13 kcal)" },
  { label: "Fat", value: "0 g" },
  { label: "of which saturates", value: "0 g", indent: true },
  { label: "Carbohydrate", value: "3.1 g" },
  { label: "of which sugars", value: "2.8 g", indent: true },
  { label: "Protein", value: "0 g" },
  { label: "Salt", value: "0 g" },
];

export const packDetails = [
  { k: "Format", v: "330 ml can" },
  { k: "Shelf life", v: "15 months (see the can for the best-before date)" },
  { k: "Serving", v: "Best served chilled" },
  { k: "Age", v: "16+ only" },
  { k: "Can size", v: "5.8 × 5.8 × 14.5 cm" },
  { k: "Can weight", v: "380 g" },
];

export const products: Product[] = [
  {
    slug: "chorus-fruit-golden-apple-melon",
    src: "/Images/chorus-fruit-golden-apple-melon.webp",
    alt: "Minecraft Drinks Chorus Fruit Golden Apple Melon can",
    tag: "Golden Apple",
    name: "Chorus Fruit Golden Apple Melon",
    flavor: "Fruit juice drink",
    body: "Crisp apple meets sweet grape and a splash of watermelon. Made with 30% apple juice.",
    long: "The name comes from Minecraft. The taste comes from apple, grape and watermelon, with 30% apple juice in every can of Chorus Fruit Golden Apple Melon.",
    highlights: [
      { k: "30%", v: "Apple Juice" },
      { k: "2.8g", v: "Sugars per 100ml" },
    ],
    details: [
      { k: "Juice", v: "30% apple juice" },
      { k: "Sugar", v: "Contains sugar (2.8 g sugars per 100 ml)" },
      { k: "Best before", v: "Printed on the base of the can" },
      { k: "Storage", v: "Protect from light, heat and frost" },
    ],
    features: [
      "Made with 30% apple juice",
      "The extra power-up for Minecraft fans",
    ],
    chips: ["330 ml", "30% apple juice", "Contains sugar"],
    imgW: 609,
    imgH: 1600,
    sugarNote: "Contains sugar: 2.8 g of sugars per 100 ml.",
    nutrition: sharedNutrition,
    bg: "linear-gradient(180deg, #EAF5FF 0%, #CFE8FA 100%)",
    accent: "#2A9DE0",
  },
  {
    slug: "tropical",
    src: "/Images/tropical.webp",
    alt: "Minecraft Drinks Tropical can",
    tag: "Tropical",
    name: "Tropical",
    flavor: "Fruit juice drink",
    body: "A bright tropical flavour, best served chilled.",
    long: "Radlberger Minecraft Tropical is a 330 ml fruit juice drink, made with 30% fruit juice and no artificial flavours or colours. Serve chilled.",
    highlights: [
      { k: "30%", v: "Fruit Juice" },
      { k: "No Added", v: "Sugar*" },
      { k: "No Artificial", v: "Flavours or Colours" },
    ],
    details: [
      { k: "Juice", v: "30% fruit juice" },
      { k: "Flavours & colours", v: "No artificial flavours or colours" },
      { k: "Sugar", v: "No added sugar*" },
    ],
    chips: ["330 ml", "30% fruit juice", "No added sugar*"],
    imgW: 634,
    imgH: 1600,
    sugarNote: "*No added sugar. Contains naturally occurring sugars.",
    bg: "linear-gradient(180deg, #FFF8E1 0%, #FFE9A8 100%)",
    accent: "#F5B81F",
  },
];
