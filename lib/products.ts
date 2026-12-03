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

export const products: Product[] = [
  {
    slug: "chorus-fruit-golden-apple-melon",
    src: "/Images/chorus-fruit-golden-apple-melon.webp",
    alt: "Minecraft Drinks Chorus Fruit, Golden Apple & Melon can",
    tag: "Flagship",
    name: "Chorus Fruit Golden Apple Melon",
    flavor: "Fruit juice drink",
    body: "A refreshing flavour inspired by creativity, exploration and discovery.",
    long: "Radlberger and Minecraft unite what connects generations: childhood memories of the past and today's spirit of adventure. The refreshing flavour blends apple, grape and watermelon, the key fruits straight from the game. Perfect for kids, teens and adults looking for a lighter alternative.",
    highlights: [
      { k: "30%", v: "Apple Juice" },
      { k: "No Added", v: "Sugar*" },
      { k: "2.8g", v: "Sugar Per 100ml" },
    ],
    details: [
      { k: "Format", v: "330ml can" },
      { k: "Case size", v: "24 cans per case" },
      { k: "Serving", v: "Best served chilled" },
    ],
    features: [
      "No added sugar*",
      "Real apple juice: the legendary Golden Apple, ready to drink",
      "Only natural flavours",
      "Only 2.8g sugar per 100ml",
      "The extra power-up for Minecraft fans",
    ],
    nutrition: [
      { label: "Energy", value: "57 kJ (13 kcal)" },
      { label: "Fat", value: "0 g" },
      { label: "of which saturates", value: "0 g", indent: true },
      { label: "Carbohydrate", value: "3.1 g" },
      { label: "of which sugars", value: "2.8 g", indent: true },
      { label: "Protein", value: "0 g" },
      { label: "Salt", value: "0 g" },
    ],
    bg: "linear-gradient(180deg, #EAF5FF 0%, #CFE8FA 100%)",
    accent: "#2A9DE0",
  },
  {
    slug: "tropical",
    src: "/Images/tropical.webp",
    alt: "Minecraft Drinks Tropical can",
    tag: "Signature",
    name: "Tropical",
    flavor: "Fruit juice drink",
    body: "A vibrant, fruit-forward flavour designed to deliver a memorable Minecraft-inspired experience.",
    long: "A bright, fruit-forward tropical blend in a can that stands out on the shelf. Officially licensed Minecraft, with no added sugar*.",
    highlights: [
      { k: "No Added", v: "Sugar*" },
      { k: "Fruit", v: "Juice Drink" },
      { k: "Family", v: "Friendly" },
    ],
    details: [
      { k: "Format", v: "330ml can" },
      { k: "Case size", v: "24 cans per case" },
      { k: "Serving", v: "Best served chilled" },
    ],
    bg: "linear-gradient(180deg, #FFF8E1 0%, #FFE9A8 100%)",
    accent: "#F5B81F",
  },
];
