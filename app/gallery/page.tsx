import GalleryGrid from "@/components/GalleryGrid";
import { ShopIntro, StoreCTA } from "@/components/ShopUI";

export const metadata = {
  title: "Minecraft Drinks Gallery",
  description:
    "Photos of Minecraft Drinks Chorus Fruit Golden Apple Melon and Tropical cans at gaming desks, picnics, the beach and events.",
  alternates: { canonical: "/gallery" },
};

export default function Page() {
  return (
    <>
      <ShopIntro title="Minecraft Drinks gallery" description="See both cans at game night, out in the sunshine and beyond. Select a photo for a closer look." tone="dark" />
      <GalleryGrid full />
      <StoreCTA />
    </>
  );
}
