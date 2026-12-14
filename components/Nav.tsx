"use client";

import { minecraftShopUrl } from "@/lib/shop";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { links } from "@/lib/navigation";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className="shop-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <Link className="brand" href="/" aria-label="Minecraft Drinks home">
        <img src="/Images/LOGO.png" alt="" />
        <span>Drinks</span>
      </Link>
      <button
        id="menu"
        ref={menu}
        type="button"
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav" aria-label="Main navigation" className={open ? "open" : ""}>
        {links.map(([url, name]) => (
          <Link
            key={url}
            href={url}
            aria-current={pathname === url ? "page" : pathname.startsWith(url + "/") ? "location" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <Link className="btn shop-header-store" href={minecraftShopUrl}>
        <ShoppingBag size={18} aria-hidden="true" /> Buy online
      </Link>
    </header>
  );
}
