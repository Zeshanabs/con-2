import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { posts } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Property Blog — Guides for Islamabad Buyers & Builders",
  description: "Buying guides, construction costs and area comparisons for Islamabad property.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title={<>Guides for buyers, sellers &amp; <em className="em">builders</em></>} lead="Practical advice from our sales and construction teams." />
      <section className="section">
        <Reveal stagger className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block overflow-hidden rounded-card bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">{p.category} · {p.readMins} min read</p>
                <h2 className="mt-2 text-xl leading-snug group-hover:text-bronze">{p.title}</h2>
                <p className="mt-2 text-sm text-navy/60">{p.excerpt}</p>
                <p className="mt-4 text-xs text-navy/45">{formatDate(p.date)}</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>
    </>
  );
}
