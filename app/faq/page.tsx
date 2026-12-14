import { ShopIntro, StoreCTA } from "@/components/ShopUI";
import Questions from "@/components/Questions";

export const metadata = {
  title: "Frequently asked questions",
  description: "Find answers about flavours, ingredients, age restrictions and UK shops.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return (
    <>
      <ShopIntro title="Frequently asked questions" description="Answers about the two flavours, product labels and where to find a can." />
      <Questions full />
      <StoreCTA />
    </>
  );
}
