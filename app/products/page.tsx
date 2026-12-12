import Flavours from "@/components/Flavours";
import {
  NutritionSpotlight,
  Highlights,
  FindStore,
} from "@/components/Sections";
export const metadata = {
  title: "Flavours",
  description:
    "Compare Tropical and Chorus Fruit Golden Apple Melon and explore what’s inside each can.",
  alternates: { canonical: "/products" },
};
export default function Page() {
  return (
    <>
      <Flavours full />
      <NutritionSpotlight />
      <Highlights />
      <FindStore />
    </>
  );
}
