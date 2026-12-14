import Flavours from "@/components/Flavours";
import { Highlights, FindStore } from "@/components/Sections";
export const metadata = {
  title: "Flavours",
  description:
    "Compare the Tropical and Chorus Fruit Golden Apple Melon Minecraft Drinks flavours.",
  alternates: { canonical: "/products" },
};
export default function Page() {
  return (
    <>
      <Flavours full />
      <Highlights />
      <FindStore />
    </>
  );
}
