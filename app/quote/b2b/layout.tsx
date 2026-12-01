import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Request a Trade Quote | Minecraft Drinks Wholesale UK" },
  description:
    "Request wholesale pricing for Minecraft Drinks in the UK. Retailers, wholesalers and hospitality can get a quote by case, pallet or truckload from Urban Pouch.",
  alternates: { canonical: "/quote/b2b" },
  openGraph: { url: "/quote/b2b" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
