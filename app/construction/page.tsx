import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { CostCalculator } from "@/components/CostCalculator";
import { LeadForm } from "@/components/LeadForm";
import { Icon, type IconName } from "@/components/Icon";
import { WaLink } from "@/components/WaLink";
import { construction } from "@/lib/data";

export const metadata: Metadata = {
  title: "House Construction in Islamabad — Grey Structure & Turnkey",
  description: "Build your home with Kharal's Ventures: grey structure, finishing and turnkey construction in Islamabad. Use our cost-per-sq-ft calculator for an instant estimate.",
  alternates: { canonical: "/construction" },
};

type SP = Record<string, string | string[] | undefined>;
export default function ConstructionPage({ searchParams }: { searchParams: SP }) {
  const area = Number(searchParams.area) || 2250;
  const finish = typeof searchParams.finish === "string" ? searchParams.finish : "standard";
  return (
    <>
      <PageHero
        eyebrow="Construction"
        title={<>We build homes the way <em className="em">you&apos;d build them</em></>}
        lead="Engineer-supervised construction from grey structure to turnkey finishing, with a fixed-scope estimate and weekly progress updates on WhatsApp."
        image={construction.heroImage}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#calculator" className="btn-navy"><Icon name="calculator" size={16} /> Estimate my cost</a>
          <WaLink source="construction_hero" text="Hi Kharal's, I'd like to discuss building my house." className="btn-wa"><Icon name="whatsapp" size={18} /> Talk to an engineer</WaLink>
        </div>
      </PageHero>

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Services" title={<>One team, from <em className="em">plot to keys</em></>} />
          <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {construction.services.map((s) => (
              <div key={s.title} className="rounded-card bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ivory text-bronze"><Icon name={s.icon as IconName} size={26} /></span>
                <h3 className="mt-6 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy text-white">
        <div className="container">
          <SectionHeading light eyebrow="Process" title={<>Five clear <em className="italic text-bronze-300">milestones</em></>} />
          <Reveal stagger as="ol" className="relative grid gap-6 md:grid-cols-5">
            {construction.process.map((p, i) => (
              <li key={p.title} className="relative rounded-card border border-white/10 bg-white/[0.04] p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bronze font-serif text-lg text-white">{i + 1}</span>
                <h3 className="mt-5 text-lg text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="section scroll-mt-20">
        <div className="container">
          <SectionHeading eyebrow="Cost calculator" title={<>Estimate your <em className="em">build cost</em></>} lead="Covered area × rate per sq ft for your chosen finish. Rates are indicative and updated regularly." />
          <div className="rounded-[18px] bg-white p-6 shadow-soft md:p-10">
            <CostCalculator detailed initialArea={area} initialFinish={finish} />
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Portfolio" title={<>Recent <em className="em">projects</em></>} lead="Sample portfolio images — replace with photos of completed Kharal's projects." />
          <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {construction.portfolio.map((p) => (
              <figure key={p.title + p.location} className="group relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
                <Image src={p.image} alt={`${p.title}, ${p.location}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-5 text-white">
                  <p className="font-serif text-lg">{p.title}</p>
                  <p className="text-[12.5px] text-white/70">{p.location} · {p.year}</p>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Lead form */}
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Free site visit</p>
            <h2 className="mt-3 text-3xl md:text-[2.4rem]">Book a <em className="em">free consultation</em></h2>
            <p className="mt-4 text-[15px] text-navy/65">Share your plot details — an engineer will visit, take measurements and prepare a bill of quantities.</p>
          </div>
          <div className="rounded-[18px] bg-white p-6 shadow-soft md:p-8">
            <LeadForm
              formName="construction_consultation"
              title="Construction consultation request"
              submitLabel="Book consultation"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "phone", label: "Phone", type: "tel", required: true },
                { name: "plot", label: "Plot size", type: "select", required: true, options: construction.plotSizes.map((p) => p.label) },
                { name: "location", label: "Plot location", required: true, placeholder: "Society / sector" },
                { name: "service", label: "Service", type: "select", options: construction.services.map((s) => s.title), full: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
