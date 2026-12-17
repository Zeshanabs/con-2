import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { site, societies } from "@/lib/data";
import { WaLink } from "./WaLink";

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-navy text-white/80">
      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="light" className="h-12" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            Verified real estate, in-house construction and government contracting from Islamabad — every deal documented.
          </p>
          <div className="mt-6 flex gap-2">
            {(["facebook", "instagram", "youtube", "linkedin"] as const).map((s) => (
              <a key={s} href={site.social[s]} aria-label={`${site.name} on ${s}`} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[11px] font-bold uppercase text-white/70 transition hover:border-bronze hover:text-bronze">
                {s.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-bronze-300">Explore</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {[
              ["Buy property", "/buy"],
              ["Rent property", "/rent"],
              ["Sell with us", "/sell"],
              ["New projects", "/new-projects"],
              ["Construction", "/construction"],
              ["Tenders & Govt.", "/tenders"],
              ["Blog", "/blog"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link className="hover:text-white" href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-bronze-300">Popular areas</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {societies.slice(0, 8).map((s) => (
              <li key={s.slug}><Link className="hover:text-white" href={`/properties/islamabad/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-bronze-300">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Icon name="phone" size={18} className="mt-0.5 shrink-0 text-bronze-300" /><a href={`tel:${site.phoneIntl}`} className="hover:text-white">{site.phone}</a></li>
            <li className="flex gap-3"><Icon name="whatsapp" size={18} className="mt-0.5 shrink-0 text-bronze-300" /><WaLink source="footer" className="hover:text-white">WhatsApp {site.phone}</WaLink></li>
            <li className="flex gap-3"><Icon name="mail" size={18} className="mt-0.5 shrink-0 text-bronze-300" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            {site.offices.map((o) => (
              <li key={o.label} className="flex gap-3"><Icon name="pin" size={18} className="mt-0.5 shrink-0 text-bronze-300" /><span><span className="block text-white">{o.label}</span>{o.address}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>{site.secp} · {site.ntn} · Listings marked * are sample data.</p>
        </div>
      </div>
    </footer>
  );
}
