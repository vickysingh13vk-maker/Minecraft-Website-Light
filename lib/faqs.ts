import { minecraftShopUrl } from "@/lib/shop";

/**
 * FAQs shown on /faq and, as FAQPage structured data, in search results.
 * Only include facts that are on the can/flyer or confirmed with Urban Pouch.
 */
export const faqs = [
  {
    q: "Where can I buy Minecraft Drinks in the UK?",
    a: "You can buy Radlberger Minecraft Drinks online through Urban Shelf, or use our Find a store page to see which UK shops stock them near you.",
    link: { href: minecraftShopUrl, label: "Buy Now" },
  },
  {
    q: "What does the Minecraft drink taste like?",
    a: "Chorus Fruit Golden Apple Melon is a fruit juice drink that tastes of crisp apple, sweet grape and a splash of watermelon, made with 30% apple juice. Tropical is a bright tropical fruit flavour. Both are best served chilled.",
    link: { href: "/products", label: "Compare the flavours" },
  },
  {
    q: "What are the two Minecraft Drinks flavours?",
    a: "Chorus Fruit Golden Apple Melon and Tropical. Look for the flavour name on the front of the can. Both come in 330 ml cans.",
    link: { href: "/products", label: "See both flavours" },
  },
  {
    q: "Do Minecraft Drinks contain sugar?",
    a: "Tropical has no added sugar and contains naturally occurring sugars. Chorus Fruit Golden Apple Melon contains sugar: it is made with 30% apple juice and its nutrition table lists 2.8 g of sugars per 100 ml.",
    link: { href: "/products", label: "See nutrition details" },
  },
  {
    q: "How many calories are in a Minecraft drink?",
    a: "Chorus Fruit Golden Apple Melon has 57 kJ (13 kcal) per 100 ml, which is about 43 kcal in a 330 ml can. For Tropical, check the nutrition values on the can label.",
    link: { href: "/products/chorus-fruit-golden-apple-melon", label: "See the nutrition table" },
  },
  {
    q: "Is the Minecraft drink suitable for children?",
    a: "No. Minecraft Drinks are not for sale to anyone under 16, so the age guidance on the can is 16+.",
  },
  {
    q: "Is there an age restriction?",
    a: "Yes. These drinks are not for sale to anyone under 16.",
  },
  {
    q: "Who makes the official Minecraft drink?",
    a: "The drinks are Radlberger Minecraft fruit juice drinks and are officially licensed. In the UK they are distributed by Urban Pouch, the retail division of Urban Shelf.",
    link: { href: "/about", label: "About Minecraft Drinks" },
  },
  {
    q: "Are Minecraft Drinks officially licensed?",
    a: "Yes. Both Tropical and Chorus Fruit Golden Apple Melon are officially licensed Minecraft fruit juice drinks.",
  },
  {
    q: "What does Chorus Fruit Golden Apple Melon mean?",
    a: "The name comes from the game. Chorus fruit, golden apple and melon are items you find in Minecraft, and the drink tastes of apple, grape and watermelon.",
    link: { href: "/products/chorus-fruit-golden-apple-melon", label: "See Chorus Fruit Golden Apple Melon" },
  },
  {
    q: "How should I store Minecraft Drinks?",
    a: "Protect Chorus Fruit Golden Apple Melon from light, heat and frost. The best-before date is printed on the base of the can, and the drinks are best served chilled.",
  },
  {
    q: "How long do Minecraft Drinks last?",
    a: "The shelf life is 15 months. Check the best-before date printed on your can. The drinks are best served chilled.",
  },
  {
    q: "Do Minecraft Drinks contain artificial flavours or colours?",
    a: "Tropical is made with 30% fruit juice, without artificial flavours or colours. For Chorus Fruit Golden Apple Melon, read the ingredient list on the can.",
    link: { href: "/products/tropical", label: "See Tropical" },
  },
  {
    q: "Where can I check ingredients and allergens?",
    a: "Read the label on your chosen can for the full ingredient list and allergen information.",
    link: { href: "/contact", label: "Ask about an ingredient" },
  },
];
