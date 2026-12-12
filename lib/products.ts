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

export const products: Product[] = [
  {
    slug: "chorus-fruit-golden-apple-melon",
    src: "/Images/chorus-fruit-golden-apple-melon.webp",
    alt: "Minecraft Drinks Chorus Fruit, Golden Apple & Melon can",
    tag: "Blue can",
    name: "Chorus Fruit Golden Apple Melon",
    flavor: "Fruit juice drink",
    body: "Crisp apple meets sweet grape and a splash of watermelon. Made with 30% apple juice.",
    long: "The name comes from Minecraft. The taste comes from apple, grape and watermelon, with 30% apple juice in every blue can.",
    highlights: [
      { k: "30%", v: "Apple Juice" },
      { k: "No Added", v: "Sugar*" },
      { k: "2.8g", v: "Sugar Per 100ml" },
    ],
    details: [
      { k: "Format", v: "330ml can" },
      { k: "Serving", v: "Best served chilled" },
    ],
    features: [
      "No added sugar*",
      "Real apple juice: the legendary Golden Apple, ready to drink",
      "Only natural flavours",
      "Only 2.8g sugar per 100ml",
      "The extra power-up for Minecraft fans",
    ],
    nutrition: sharedNutrition,
    bg: "linear-gradient(180deg, #EAF5FF 0%, #CFE8FA 100%)",
    accent: "#2A9DE0",
  },
  {
    slug: "tropical",
    src: "/Images/tropical.webp",
    alt: "Minecraft Drinks Tropical can",
    tag: "Yellow can",
    name: "Tropical",
    flavor: "Fruit juice drink",
    body: "The same refreshing Minecraft soft drink, in a tropical-themed yellow can.",
    long: "Radlberger Minecraft Tropical is a 330 ml soft drink. Its published nutrition values match the Chorus Fruit Golden Apple Melon flavour. Serve chilled.",
    highlights: [
      { k: "No Added", v: "Sugar*" },
      { k: "13 kcal", v: "Per 100 ml" },
      { k: "2.8 g", v: "Sugars per 100 ml" },
    ],
    details: [
      { k: "Format", v: "330ml can" },
      { k: "Serving", v: "Best served chilled" },
    ],
    nutrition: sharedNutrition,
    bg: "linear-gradient(180deg, #FFF8E1 0%, #FFE9A8 100%)",
    accent: "#F5B81F",
  },
];
