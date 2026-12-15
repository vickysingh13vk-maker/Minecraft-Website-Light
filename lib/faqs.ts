import { minecraftShopUrl } from "@/lib/shop";

/**
 * FAQs shown on /faq and, as FAQPage structured data, in search results.
 * Only include facts that are on the can/flyer or confirmed with Urban Pouch.
 */
export const faqs = [
  {
    q: "Where can I buy Minecraft Drinks in the UK?",
    a: "Radlberger Minecraft Drinks are sold to UK shops and retailers through Urban Shelf, and you can browse both flavours there. Ordering requires an approved trade account. To buy a single can, use our Find a store page to see which shops stock them.",
    link: { href: minecraftShopUrl, label: "Buy Now" },
  },
  {
    q: "What does the Minecraft drink taste like?",
    a: "Chorus Fruit Golden Apple Melon is a fruit juice drink that tastes of crisp apple, sweet grape and a splash of watermelon, made with 30% apple juice. Tropical is a bright tropical fruit flavour. Both are best served chilled.",
    link: { href: "/products", label: "Compare the flavours" },
  },
  {
    q: "What are the two Minecraft Drinks flavours?",
    a: "Chorus Fruit Golden Apple Melon (Golden Apple) and Tropical. Look for the flavour name on the front of the can. Both come in 330 ml cans.",
    link: { href: "/products", label: "See both flavours" },
  },
  {
    q: "Do Minecraft Drinks contain sugar?",
    a: "Both flavours have no added sugar and contain naturally occurring sugars. The published nutrition values list 2.8 g of sugars per 100 ml.",
    link: { href: "/products", label: "See nutrition details" },
  },
  {
    q: "How many calories are in a Minecraft drink?",
    a: "Chorus Fruit Golden Apple Melon has 57 kJ (13 kcal) per 100 ml, which is about 43 kcal in a 330 ml can. Check the label on your can for the nutrition values for that flavour.",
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
    a: "The drinks are Radlberger Minecraft fruit juice drinks, made in Austria and officially licensed. In the UK they are distributed by Urban Pouch, the retail division of Urban Shelf. Some shops list the brand as Radiberger, but the maker is Radlberger.",
    link: { href: "/about", label: "About Minecraft Drinks" },
  },
  {
    q: "Are Minecraft Drinks officially licensed?",
    a: "Yes. Both Tropical and Chorus Fruit Golden Apple Melon are officially licensed Minecraft fruit juice drinks.",
  },
  {
    q: "What does Chorus Fruit Golden Apple Melon mean?",
    a: "The name comes from the game. Chorus fruit, golden apple and melon are items you find in Minecraft, and the drink tastes of apple, grape and watermelon.",
    link: { href: "/products/chorus-fruit-golden-apple-melon", label: "Meet Golden Apple" },
  },
  {
    q: "How many cans are in a case of Minecraft Drinks?",
    a: "Trade orders come as 24 cans per tray, in 330 ml cans.",
    link: { href: minecraftShopUrl, label: "Order on Urban Shelf" },
  },
  {
    q: "How can my shop stock Minecraft Drinks?",
    a: "Urban Shelf supplies independent UK shops. Order Minecraft Drinks through Urban Shelf with an approved trade account, or contact the Urban Pouch team with any questions.",
    link: { href: "/contact", label: "Contact us" },
  },
  {
    q: "How long do Minecraft Drinks last?",
    a: "The shelf life is 15 months. Check the best-before date printed on your can. The drinks are best served chilled.",
  },
  {
    q: "Where can I check ingredients and allergens?",
    a: "Read the label on your chosen can for the full ingredient list and allergen information.",
    link: { href: "/contact", label: "Ask about an ingredient" },
  },
];
