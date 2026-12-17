import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, site } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/Icon";
import { WaLink } from "@/components/WaLink";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.excerpt, images: [{ url: p.image }] } };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, image: p.image, datePublished: p.date, author: { "@type": "Organization", name: site.name } };
  return (
    <article className="pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="container max-w-3xl pt-12 text-center">
        <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-bronze hover:underline"><Icon name="chevronLeft" size={16} /> All articles</Link>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">{p.category} · {p.readMins} min read</p>
        <h1 className="mt-3 text-3xl leading-tight md:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-navy/50">{formatDate(p.date)}</p>
      </header>
      <div className="container mt-10 max-w-5xl">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[18px] shadow-soft">
          <Image src={p.image} alt="" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="container mt-12 max-w-2xl space-y-5 text-[16.5px] leading-[1.8] text-navy/80">
        <p className="font-serif text-xl italic text-navy">{p.excerpt}</p>
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
        <p className="text-xs text-navy/45">(Sample article copy — replace with the final text.)</p>
        <div className="mt-10 rounded-card bg-navy p-8 text-white">
          <h2 className="text-2xl text-white">Have a question about this?</h2>
          <p className="mt-2 text-white/70">Our team answers on WhatsApp within 24 hours.</p>
          <WaLink source={`blog_${p.slug}`} text={`Hi Kharal's, I read "${p.title}" and have a question.`} className="btn-wa mt-5"><Icon name="whatsapp" size={18} /> Ask on WhatsApp</WaLink>
        </div>
      </div>
    </article>
  );
}
