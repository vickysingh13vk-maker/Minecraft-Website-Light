import Flavours from "@/components/Flavours";
import { StoreCTA, WaysToBuy } from "@/components/ShopUI";

export const metadata = {
  title: "Flavours",
  description: "Compare the Tropical and Chorus Fruit Golden Apple Melon Minecraft Drinks flavours.",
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
