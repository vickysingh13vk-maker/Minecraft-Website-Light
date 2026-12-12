import { FindStore } from "@/components/Sections";
import Contact from "@/components/Contact";
export const metadata = {
  title: "Contact us",
  description:
    "Ask about ingredients, finding a shop or a problem with your can.",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <>
      <Contact full />
      <FindStore />
    </>
  );
}
