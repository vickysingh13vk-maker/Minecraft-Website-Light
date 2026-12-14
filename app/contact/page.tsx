import { ShopIntro } from "@/components/ShopUI";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact us",
  description: "Ask about ingredients, finding a shop or a problem with your can.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <ShopIntro title="Contact us" description="Ask the Urban Pouch team about a flavour, a local stockist or a can you’ve bought." />
      <Contact />
    </>
  );
}
