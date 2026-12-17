"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import site from "@/data/site.json";
import { track } from "@/lib/analytics";

/** Main navigation — edit labels / links here. */
export const NAV = [
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "Sell With Us", href: "/sell" },
  { label: "New Projects", href: "/new-projects" },
  { label: "Construction", href: "/construction" },
  { label: "Tenders", href: "/tenders" },
  { label: "About", href: "/about" },
];

function isActive(pathname: string, href: string) {
  if (href === "/buy") return pathname === "/buy" || (pathname.startsWith("/properties") && !pathname.includes("rent"));
  return pathname === href || pathname.startsWith(href + "/");
}

export function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`sticky top-0 z-[1000] border-b border-line bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-card" : ""}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-navy focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Kharal's Ventures — home" className="shrink-0">
          <Logo className="h-10 md:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => {
              const active = isActive(pathname, n.href);
              return (
                <li key={n.href} className="relative">
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-3 py-6 text-[13.5px] font-semibold transition-colors ${active ? "text-navy" : "text-navy/70 hover:text-navy"}`}
                  >
                    {n.label}
                    {active && (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-bronze" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneIntl}`}
            className="hidden items-center gap-2 px-2 text-sm font-semibold text-navy/80 hover:text-bronze lg:flex"
            onClick={() => track("call_click", { location: "header" })}
          >
            <Icon name="phone" size={16} /> {site.phone}
          </a>
          <Link href="/sell#list-form" className="btn-navy hidden px-4 py-2.5 sm:inline-flex">
            <Icon name="plus" size={16} /> List Your Property
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-soft border border-line xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white xl:hidden"
          >
            <ul className="container divide-y divide-line py-2">
              {[...NAV, { label: "Contact", href: "/contact" }, { label: "Blog", href: "/blog" }].map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link href={n.href} className={`flex items-center justify-between py-4 font-serif text-xl ${isActive(pathname, n.href) ? "text-bronze" : "text-navy"}`}>
                    {n.label} <Icon name="chevronRight" size={18} />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container grid gap-3 pb-10 pt-2">
              <Link href="/sell#list-form" className="btn-navy w-full">
                <Icon name="plus" size={16} /> List Your Property
              </Link>
              <a href={`tel:${site.phoneIntl}`} className="btn-outline w-full">
                <Icon name="phone" size={16} /> {site.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
