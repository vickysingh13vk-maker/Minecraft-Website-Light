import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { faqs } from "@/lib/faqs";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://urbanpouch.co.uk"),
  title: {
    default: "Minecraft Drinks UK | Official UK Distribution Partner | Urban Pouch",
    template: "%s | Urban Pouch × Minecraft Drinks",
  },
  description:
    "Discover Minecraft Drinks in the UK, the only Minecraft drink in Europe. Officially distributed by Urban Pouch. Explore the range, learn about the partnership and request trade pricing today.",
  keywords: [
    "Minecraft Drinks UK",
    "Official Minecraft Drink",
    "UK Minecraft Distributor",
    "Licensed Minecraft Beverage",
    "Minecraft Drinks Wholesale",
    "Minecraft Drinks Distribution UK",
    "Gaming Drinks UK",
    "Licensed Minecraft Products",
  ],
  authors: [{ name: "Urban Pouch" }],
  creator: "Urban Pouch",
  publisher: "Urban Pouch",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://urbanpouch.co.uk",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Minecraft Drinks UK: Chorus Fruit Golden Apple Melon and Tropical cans" }],
    siteName: "Urban Pouch × Minecraft Drinks",
    title: "Urban Pouch × Minecraft Drinks UK",
    description:
      "The official UK distribution partnership powering Minecraft Drinks across the United Kingdom.",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
    title: "Urban Pouch × Minecraft Drinks UK",
    description:
      "Premium gaming-inspired beverages, distributed nationwide across the UK.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${space.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
                ...[
                  ["Chorus Fruit Golden Apple Melon", "/Images/chorus-fruit-golden-apple-melon.webp"],
                  ["Tropical", "/Images/tropical.webp"],
                ].map(([name, img]) => ({
                  "@type": "Product",
                  name: `Minecraft Drinks ${name}`,
                  description: `Officially licensed Minecraft fruit juice drink, ${name}. No added sugar (contains naturally occurring sugars).`,
                  image: `https://urbanpouch.co.uk${img}`,
                  brand: { "@type": "Brand", name: "Minecraft Drinks" },
                })),
              ],
            }),
          }}
        />
        <noscript>
          <style>{`[style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Urban Pouch",
              url: "https://urbanpouch.co.uk",
              logo: "https://urbanpouch.co.uk/Images/urban-pouch-logo.png",
              description:
                "UK distribution partner for Minecraft Drinks.",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+44-20-3970-0000",
                contactType: "sales",
                areaServed: "GB",
                availableLanguage: ["English"],
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-ink-900 selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
