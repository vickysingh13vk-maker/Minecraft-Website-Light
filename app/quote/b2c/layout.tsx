import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Where to Buy Minecraft Drinks UK | Enquiries" },
  description:
    "Looking for Minecraft Drinks in the UK? Tell us your postcode and we will help you find a stockist near you.",
  alternates: { canonical: "/quote/b2c" },
  openGraph: { url: "/quote/b2c" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
