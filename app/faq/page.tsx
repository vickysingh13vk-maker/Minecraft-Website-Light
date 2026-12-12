import { FindStore } from "@/components/Sections";
import Questions from "@/components/Questions";
export const metadata = {
  title: "Frequently asked questions",
  description:
    "Find answers about flavours, ingredients, age restrictions and UK shops.",
  alternates: { canonical: "/faq" },
};
export default function Page() {
  return (
    <>
      <Questions full />
      <FindStore />
    </>
  );
}
