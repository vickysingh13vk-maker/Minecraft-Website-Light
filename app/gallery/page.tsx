import GalleryGrid from "@/components/GalleryGrid";
import { ShopIntro, StoreCTA } from "@/components/ShopUI";

export const metadata = {
  title: "Gallery",
  description: "See Minecraft Drinks at gaming desks, on days out and at events.",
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
