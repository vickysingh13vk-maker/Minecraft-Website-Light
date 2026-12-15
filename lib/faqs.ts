import { minecraftShopUrl } from "@/lib/shop";
export const faqs = [
  {
    q: "Where can I buy Minecraft Drinks?",
    a: "Find both flavours on Urban Shelf. You’ll need an approved trade account to order.",
    link: { href: minecraftShopUrl, label: "Buy Now" },
  },
  {
    q: "What are the two flavours?",
    a: "Chorus Fruit Golden Apple Melon (Golden Apple) and Tropical. Look for the flavour name on the front of the can. Both come in 330 ml cans.",
    link: { href: "/products", label: "Compare the flavours" },
  },
  {
    q: "Do the drinks contain sugar?",
    a: "Both have no added sugar and contain naturally occurring sugars. The published nutrition values for both flavours list 2.8 g of sugars per 100 ml.",
    link: { href: "/products", label: "See flavour and nutrition details" },
  },
  {
    q: "Where can I check ingredients and allergens?",
    a: "Read the label on your chosen can for the full ingredient list and allergen information.",
    link: { href: "/contact", label: "Ask about an ingredient" },
  },
  {
    q: "Are both flavours officially licensed?",
    a: "Yes. Both Tropical and Chorus Fruit Golden Apple Melon are officially licensed Minecraft fruit juice drinks.",
  },
  {
    q: "Is there an age restriction?",
    a: "Yes. These drinks are not for sale to anyone under 16.",
  },
];
