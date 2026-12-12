import { FindStore } from "@/components/Sections";
import GalleryGrid from "@/components/GalleryGrid";
export const metadata = {
  title: "Gallery",
  description:
    "See Minecraft Drinks at gaming desks, on days out and at events.",
  alternates: { canonical: "/gallery" },
};
export default function Page() {
  return (
    <>
      <GalleryGrid full />
      <FindStore />
    </>
  );
}
