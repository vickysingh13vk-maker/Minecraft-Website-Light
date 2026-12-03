import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate bg-ink-900 text-white overflow-hidden border-b border-white/10 pt-28 md:pt-36">
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/25 blur-[120px]" aria-hidden />
      <div className="container-x pb-12 lg:pb-16 relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-white/50">
            <Link href="/" className="hover:text-primary">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {c.href ? <Link href={c.href} className="hover:text-primary">{c.label}</Link> : <span className="text-white/80">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="text-[11px] uppercase tracking-[0.28em] font-bold text-primary mb-4">{eyebrow}</div>
        <h1 className="heading-display text-[36px] md:text-[52px] lg:text-[60px] leading-[1.03] text-balance max-w-3xl">
          {title} {highlight && <span className="text-primary">{highlight}</span>}
        </h1>
        {subtitle && <p className="mt-5 text-base md:text-lg text-white/60 leading-relaxed max-w-2xl">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
