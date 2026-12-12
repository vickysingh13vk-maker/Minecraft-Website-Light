import {
  Hero,
  NutritionSpotlight,
  Story,
  Highlights,
  FindStore,
} from "@/components/Sections";
import Flavours from "@/components/Flavours";
import GalleryGrid from "@/components/GalleryGrid";
import Partnership from "@/components/Partnership";
import Contact from "@/components/Contact";
import Questions from "@/components/Questions";
export const metadata = {
  description: "Discover both flavours and find Minecraft Drinks near you.",
  alternates: { canonical: "/" },
};
export default function Page() {
  return (
    <>
      <Hero />
      <Flavours />
      <NutritionSpotlight />
      <Story />
      <Highlights />
      <GalleryGrid />
      <Partnership />
      <Contact />
      <FindStore />
      <Questions />
    </>
  );
}
