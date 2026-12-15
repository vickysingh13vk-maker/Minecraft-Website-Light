import { Hero, Story } from "@/components/Sections";
import Flavours from "@/components/Flavours";
import GalleryGrid from "@/components/GalleryGrid";
import Partnership from "@/components/Partnership";
import Questions from "@/components/Questions";
import { StoreCTA, WaysToBuy } from "@/components/ShopUI";

export const metadata = {
  description: "Discover both flavours and shop Minecraft Drinks on Urban Shelf.",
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
