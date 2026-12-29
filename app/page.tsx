import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { ProjectsCarousel } from "@/components/home/ProjectsCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Parallax } from "@/components/Reveal";
import { Icon, type IconName } from "@/components/Icon";
import { CostCalculator } from "@/components/CostCalculator";
import { LeadForm } from "@/components/LeadForm";
import { TestimonialCard } from "@/components/TestimonialCard";
import { StatusPill } from "@/components/StatusPill";
import { countByType, societies, testimonials, tenders, posts, TYPE_LABELS } from "@/lib/data";
import { formatDate } from "@/lib/format";
import type { PropertyType } from "@/lib/types";

// HOMEPAGE — each numbered block below matches a section of the brief.

const TYPES: { type: PropertyType; icon: IconName; blurb: string }[] = [
  { type: "house", icon: "home", blurb: "Family homes & villas" },
  { type: "plot", icon: "grid", blurb: "Residential & commercial" },
  { type: "apartment", icon: "building", blurb: "Studios to penthouses" },
  { type: "commercial", icon: "store", blurb: "Shops, offices, plazas" },
  { type: "farmhouse", icon: "tree", blurb: "Farmhouses & farm plots" },
];

const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Verified Titles", text: "Ownership, NOC and society dues are checked before a listing earns the Verified badge." },
  { icon: "tag", title: "Transparent Pricing", text: "Real market comparisons and a clear commission — no hidden charges at transfer." },
  { icon: "hammer", title: "In-house Construction", text: "Buy a plot and build with our own engineers, with a fixed-scope estimate." },
  { icon: "headset", title: "After-sale Support", text: "Transfer, utilities, tenants and resale — we stay with you after the deal." },
];

export default function HomePage() {
  return (
    <>
      {/* 1–2. Header is in layout; HERO */}
      <Hero />

      {/* 3. Browse by type */}
      <section className="section pt-4 md:pt-6" aria-labelledby="types-h">
        <div className="container">
          <SectionHeading eyebrow="Browse by type" title={<span id="types-h">What are you <em className="em">looking for?</em></span>} />
          <Reveal stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {TYPES.map((t) => (
              <Link
                key={t.type}
                href={`/properties?type=${t.type}`}
                className="group flex flex-col rounded-card border border-line/70 bg-gradient-to-br from-white to-ivory-50 p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-bronze/50 hover:shadow-soft"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory text-navy ring-1 ring-navy/[0.04] transition duration-300 group-hover:rotate-[-4deg] group-hover:bg-navy group-hover:text-white">
                  <Icon name={t.icon} size={22} />
                </span>
                <span className="mt-5 font-serif text-lg text-navy">{TYPE_LABELS[t.type]}</span>
                <span className="mt-0.5 text-[12.5px] text-navy/55">{t.blurb}</span>
                <span className="mt-4 flex items-center justify-between text-[13px] font-semibold text-bronze">
                  {countByType(t.type)} listings
                  <Icon name="arrowRight" size={16} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4. Featured listings */}
      <section className="section bg-ivory-200/40" aria-labelledby="featured-h">
        <div className="container">
          <SectionHeading eyebrow="Featured" title={<span id="featured-h">Handpicked, <em className="em">verified</em> properties</span>} lead="Every featured listing has been visited, photographed and document-checked by our team." />
          <FeaturedListings />
        </div>
      </section>

      {/* 5. Why buy through Kharal's */}
      <section className="section" aria-labelledby="why-h">
        <div className="container">
          <SectionHeading align="center" eyebrow="Why Kharal's" title={<span id="why-h">Why buy through <em className="em">Kharal&apos;s</em></span>} lead="A property partner that checks, builds and stays — from the first visit to the day you get your keys." />
          <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <div key={w.title} className="group relative overflow-hidden rounded-card bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <span className="absolute right-5 top-4 font-serif text-5xl text-ivory-200 transition group-hover:text-bronze/20">0{i + 1}</span>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white">
                  <Icon name={w.icon} size={26} />
                </span>
                <h3 className="relative mt-6 text-xl">{w.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-navy/65">{w.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Build on your plot — navy banner with mini calculator */}
      <section className="container" aria-labelledby="build-h">
        <Reveal className="relative overflow-hidden rounded-[22px] bg-navy px-6 py-12 text-white shadow-lift md:px-12 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/[0.04]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-bronze/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <p className="eyebrow text-bronze-300">Construction</p>
              <h2 id="build-h" className="mt-3 text-3xl leading-tight text-white md:text-[2.5rem]">
                Own a plot? <em className="italic text-bronze-300">Build on it</em> with us.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                From grey structure to turnkey finishing — engineer-supervised, milestone-based and photographed every week on WhatsApp.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-white/80">
                {["Free site visit & BOQ", "Approved drawings handled for you", "Structural warranty on handover"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Icon name="check" size={16} className="text-bronze-300" /> {t}</li>
                ))}
              </ul>
              <Link href="/construction" className="btn-ghost-light mt-7">Explore construction <Icon name="arrowRight" size={16} /></Link>
            </div>
            <CostCalculator dark />
          </div>
        </Reveal>
      </section>

      {/* 7. New projects carousel */}
      <section className="section" aria-labelledby="projects-h">
        <div className="container">
          <SectionHeading eyebrow="New projects" title={<span id="projects-h">Launches with <em className="em">easy instalments</em></span>} lead="Book with a down payment and pay the rest in monthly instalments. Plans shown are samples." />
          <ProjectsCarousel />
        </div>
      </section>

      {/* 8. Area guides */}
      <section className="section bg-white" aria-labelledby="areas-h">
        <div className="container">
          <SectionHeading eyebrow="Area guides" title={<span id="areas-h">Know the <em className="em">neighbourhood</em></span>} lead="Islamabad sectors and societies we know street by street." action={<Link href="/properties" className="hidden items-center gap-1.5 text-sm font-semibold hover:text-bronze md:flex">All areas <Icon name="arrowRight" size={16} /></Link>} />
          <Reveal stagger className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-4">
            {societies.slice(0, 7).map((s, i) => (
              <Link
                key={s.slug}
                href={`/properties/islamabad/${s.slug}`}
                className={`group relative overflow-hidden rounded-card shadow-card ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} ${i === 3 ? "lg:col-span-2" : ""}`}
              >
                <Parallax className="absolute -inset-y-8 inset-x-0" amount={50}>
                  <Image src={s.image} alt={`${s.name}, Islamabad`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="pill bg-white/15 text-[10px] text-white backdrop-blur">{s.kind}</span>
                  <h3 className={`mt-2 text-white ${i === 0 ? "text-3xl" : "text-xl"}`}>{s.name}</h3>
                  <p className={`mt-1 text-[13px] text-white/75 ${i === 0 ? "max-w-md" : "line-clamp-1"}`}>{i === 0 ? s.blurb : s.avg}</p>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 9. Sell / list CTA */}
      <section className="section" aria-labelledby="sell-h">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Sell with us</p>
            <h2 id="sell-h" className="mt-3 text-3xl leading-tight md:text-[2.6rem]">
              List your property and <em className="em">meet serious buyers</em>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-navy/65">
              Free valuation, professional photos and verified buyers. Share a few details and our team will call you back within 24 hours.
            </p>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
              {[["Free", "valuation"], ["Pro", "photography"], ["24h", "call back"]].map(([a, b]) => (
                <div key={b} className="rounded-card bg-white p-4 text-center shadow-card">
                  <p className="font-serif text-2xl text-bronze">{a}</p>
                  <p className="text-[12px] font-medium text-navy/60">{b}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="rounded-[18px] bg-white p-6 shadow-soft md:p-8">
            <h3 className="mb-5 text-2xl">Quick listing form</h3>
            <LeadForm
              formName="home_list_property"
              title="New property listing request"
              submitLabel="List my property"
              fields={[
                { name: "name", label: "Owner name", required: true, placeholder: "Full name" },
                { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "03XX-XXXXXXX" },
                { name: "location", label: "Location", required: true, placeholder: "e.g. DHA Phase 2, Sector A" },
                { name: "type", label: "Type", type: "select", required: true, options: ["House", "Plot", "Apartment", "Commercial", "Farmhouse"] },
                { name: "price", label: "Expected price (PKR)", placeholder: "e.g. 2.5 Crore", full: true },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* 10a. Testimonials */}
      <section className="section bg-white" aria-labelledby="testi-h">
        <div className="container">
          <SectionHeading align="center" eyebrow="Client stories" title={<span id="testi-h">Trusted by <em className="em">families</em> across Islamabad</span>} />
          <Reveal stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => <TestimonialCard key={t.name} t={t} />)}
          </Reveal>
          <p className="mt-6 text-center text-xs text-navy/45">* Placeholder testimonials — to be replaced with verified client reviews.</p>
        </div>
      </section>

      {/* 10b. Tenders & Govt. projects mini-section */}
      <section className="section" aria-labelledby="tenders-h">
        <div className="container grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">Government contracting</p>
            <h2 id="tenders-h" className="mt-3 text-3xl leading-tight md:text-[2.5rem]">
              Tenders &amp; <em className="em">Govt. projects</em>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-navy/65">
              Civil works, renovations and infrastructure for public-sector departments — delivered on schedule with full documentation.
            </p>
            <Link href="/tenders" className="btn-navy mt-7">View all tenders <Icon name="arrowRight" size={16} /></Link>
          </Reveal>
          <Reveal className="overflow-hidden rounded-card bg-white shadow-card">
            <ul className="divide-y divide-line">
              {tenders.tenders.slice(0, 4).map((t) => (
                <li key={t.ref} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-navy/45">{t.ref} · {t.location}</p>
                    <p className="mt-1 font-semibold text-navy">{t.title}</p>
                    <p className="text-[13px] text-navy/55">{t.department}</p>
                  </div>
                  <StatusPill status={t.status} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 10c. Blog */}
      <section className="section bg-white" aria-labelledby="blog-h">
        <div className="container">
          <SectionHeading eyebrow="Insights" title={<span id="blog-h">From the <em className="em">blog</em></span>} action={<Link href="/blog" className="flex items-center gap-1.5 text-sm font-semibold hover:text-bronze">All articles <Icon name="arrowRight" size={16} /></Link>} />
          <Reveal stagger className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block overflow-hidden rounded-card bg-ivory-50 transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">{p.category} · {p.readMins} min read</p>
                  <h3 className="mt-2 text-lg leading-snug group-hover:text-bronze">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-navy/60">{p.excerpt}</p>
                  <p className="mt-4 text-xs text-navy/45">{formatDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
