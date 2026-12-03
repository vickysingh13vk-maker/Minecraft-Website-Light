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
    long: "Inspired by two of the game's best-known items, Chorus Fruit and the Golden Apple, this fruit juice drink brings a taste of the Overworld to the can. Officially licensed Minecraft, with no added sugar*.",
    highlights: [
      { k: "No Added", v: "Sugar*" },
      { k: "Fruit", v: "Juice Drink" },
      { k: "Family", v: "Friendly" },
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
    bg: "linear-gradient(180deg, #FFF8E1 0%, #FFE9A8 100%)",
    accent: "#F5B81F",
  },
];
