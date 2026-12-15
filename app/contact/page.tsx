import { ShopIntro } from "@/components/ShopUI";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact the Urban Pouch team",
  description:
    "Contact the Urban Pouch team about Minecraft Drinks: ingredients and allergens, finding a shop, online orders or a problem with a can.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <ShopIntro title="Contact us" description="Ask the Urban Pouch team about a flavour, an online order or a can you’ve bought." />
      <Contact />
    </>
  );
}
