"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { links } from "@/lib/navigation";
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <Link className="brand" href="/">
        <img src="/Images/LOGO.png" alt="Minecraft" />
        <span>Drinks</span>
      </Link>
      <nav id="nav" className={open ? "open" : ""}>
        {links.map(([url, name]) => (
          <Link
            key={url}
            href={url}
            aria-current={pathname === url ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <Link className="btn" href="/stores">
        <MapPin size={18} /> Find a store
      </Link>
      <button
        id="menu"
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
