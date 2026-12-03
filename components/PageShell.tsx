import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import { FooterBar } from "@/components/Footer";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-ink-900">
      <Nav />
      <main>{children}</main>
      <FooterBar />
    </div>
  );
}
