import { Hero, Story } from "@/components/Sections";
import Flavours from "@/components/Flavours";
import GalleryGrid from "@/components/GalleryGrid";
import Partnership from "@/components/Partnership";
import Questions from "@/components/Questions";
import { StoreCTA, WaysToBuy } from "@/components/ShopUI";

export const metadata = {
  description:
    "Official Minecraft fruit juice drinks in the UK: Chorus Fruit Golden Apple Melon and Tropical, 330 ml cans with no added sugar. See nutrition, find a shop or buy online.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <Hero />
      <Flavours />
      <Story />
      <GalleryGrid />
      <WaysToBuy />
      <Partnership />
      <Questions />
      <StoreCTA />
    </>
  );
}
