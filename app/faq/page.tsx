import { ShopIntro, StoreCTA } from "@/components/ShopUI";
import Questions from "@/components/Questions";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";

export const metadata = {
  title: "Minecraft Drinks FAQs",
  description:
    "Answers about Minecraft Drinks UK: the two flavours, sugar and ingredients, the 16+ age restriction, and where to buy Chorus Fruit Golden Apple Melon and Tropical.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <ShopIntro title="Frequently asked questions" description="Answers about the two flavours, product labels and where to find a can." />
      <Questions full />
      <StoreCTA />
    </>
  );
}
