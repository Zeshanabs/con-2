import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Kharal's Ventures",
  description: "Kharal's Ventures (SMC-Private) Limited is an Islamabad company in real estate, construction and government contracting. SECP registered, every deal documented.",
  alternates: { canonical: "/about" },
};

const PILLARS: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "home", title: "Real estate", text: "Buying, selling and renting homes, plots and commercial property — verified and documented.", href: "/buy" },
  { icon: "hammer", title: "Construction", text: "Grey structure, finishing and turnkey homes built by our own engineers and crews.", href: "/construction" },
  { icon: "building", title: "Government contracting", text: "Civil and infrastructure works for public-sector departments.", href: "/tenders" },
];

const VALUES = [
  ["Honesty first", "We tell you what a property is really worth — even when it's less than you hoped."],
  ["Paperwork you can see", "Title, NOC and dues are checked and shared with you before any payment."],
  ["One accountable team", "Sales, construction and after-sale support under one roof."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>An Islamabad company built on <em className="em">trust</em></>}
        lead={`${site.legalName} helps families and investors buy, build and grow property with confidence — from a first plot to a finished home.`}
        image="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=70"
      />

      <section className="section">
        <div className="container">
          <Reveal stagger className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {site.companyStats.map((s) => (
              <div key={s.label} className="rounded-card bg-white p-6 text-center shadow-card">
                <p className="font-serif text-4xl text-navy"><CountUp value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-navy/60">{s.label}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-3 text-center text-xs text-navy/45">* Placeholder figures — confirm before launch.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[18px] shadow-soft">
            <Image src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=70" alt="Handshake after a property deal" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl md:text-[2.4rem]">Real estate, construction &amp; <em className="em">contracting</em></h2>
            <p className="mt-5 text-[15px] leading-relaxed text-navy/70">
              Kharal&apos;s Ventures started with a simple promise: no client should lose money to unclear paperwork. Today we run offices in Gulberg Residencia and DHA Phase 2, a construction team that builds homes across Islamabad, and a contracting arm that delivers public-sector projects.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-navy/70">(Placeholder copy — replace with the company&apos;s own story, founding year and leadership.)</p>
            <ul className="mt-8 space-y-4">
              {VALUES.map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white"><Icon name="check" size={16} /></span>
                  <span><span className="block font-semibold">{t}</span><span className="text-sm text-navy/65">{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading align="center" eyebrow="What we do" title={<>Three businesses, <em className="em">one standard</em></>} />
          <Reveal stagger className="grid gap-5 md:grid-cols-3">
            {PILLARS.map((p) => (
              <Link key={p.title} href={p.href} className="group rounded-card bg-white p-8 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white"><Icon name={p.icon} size={26} /></span>
                <h3 className="mt-6 text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/65">{p.text}</p>
                <span className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-bronze">Learn more <Icon name="arrowRight" size={16} className="transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container">
          <div className="grid gap-4 rounded-card bg-navy p-8 text-white md:grid-cols-3 md:p-10">
            <div><p className="text-[11px] uppercase tracking-[0.2em] text-bronze-300">Registered name</p><p className="mt-2 font-semibold">{site.legalName}</p></div>
            <div><p className="text-[11px] uppercase tracking-[0.2em] text-bronze-300">SECP</p><p className="mt-2 font-semibold">{site.secp}</p></div>
            <div><p className="text-[11px] uppercase tracking-[0.2em] text-bronze-300">Tax</p><p className="mt-2 font-semibold">{site.ntn}</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
