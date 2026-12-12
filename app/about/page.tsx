import {
  Story,
  Highlights,
  NutritionSpotlight,
  FindStore,
} from "@/components/Sections";
import Partnership from "@/components/Partnership";
export const metadata = {
  title: "Our story",
  description: "Discover how Minecraft inspired the blue and yellow cans.",
  alternates: { canonical: "/about" },
};
export default function Page() {
  return (
    <>
      <Story full />
      <Highlights />
      <NutritionSpotlight />
      <Partnership />
      <FindStore />
    </>
  );
}
