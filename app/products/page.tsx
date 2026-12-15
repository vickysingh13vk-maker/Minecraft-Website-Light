import Flavours from "@/components/Flavours";
import { StoreCTA, WaysToBuy } from "@/components/ShopUI";

export const metadata = {
  title: "Flavours: Golden Apple Melon & Tropical",
  description:
    "Compare the two Minecraft fruit juice drinks: Chorus Fruit Golden Apple Melon and Tropical. 330 ml cans, no added sugar*, best served chilled. See nutrition and where to buy.",
  alternates: { canonical: "/products" },
};

export default function Page() {
  return (
    <>
      <Flavours full />
      <WaysToBuy />
      <StoreCTA />
    </>
  );
}
