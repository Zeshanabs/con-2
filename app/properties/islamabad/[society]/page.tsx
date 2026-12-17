import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ListingsExplorer } from "@/components/listings/ListingsExplorer";
import { DEFAULT_FILTERS, type Filters } from "@/lib/filters";
import { societies, getSociety } from "@/lib/data";
import { Icon } from "@/components/Icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return societies.map((s) => ({ society: s.slug }));
}

export function generateMetadata({ params }: { params: { society: string } }): Metadata {
  const s = getSociety(params.society);
  if (!s) return {};
  return {
    title: `Property in ${s.name}, Islamabad — Houses, Plots & Apartments`,
    description: `${s.blurb} Browse verified listings for sale and rent in ${s.name}.`,
    alternates: { canonical: `/properties/islamabad/${s.slug}` },
    openGraph: { title: `Property in ${s.name}, Islamabad`, description: s.blurb, images: [{ url: s.image }] },
  };
}

export default function SocietyPage({ params }: { params: { society: string } }) {
  const s = getSociety(params.society);
  if (!s) notFound();
  const preset: Partial<Filters> = { society: s.slug };
  return (
    <>
      {/* Area guide header */}
      <section className="relative overflow-hidden bg-navy text-white">
        <Image src={s.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        <div className="relative mx-auto max-w-[1720px] px-4 py-12 lg:px-6 md:py-16">
          <p className="eyebrow text-bronze-300">Area guide · {s.kind}</p>
          <h2 className="mt-3 max-w-2xl text-3xl text-white md:text-5xl">{s.name}</h2>
          <p className="mt-4 max-w-xl text-white/75">{s.blurb}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.highlights.map((h) => (
              <li key={h} className="pill bg-white/10 text-[10.5px] text-white backdrop-blur"><Icon name="check" size={12} className="text-bronze-300" /> {h}</li>
            ))}
            <li className="pill bg-bronze text-[10.5px] text-white">{s.avg}</li>
          </ul>
        </div>
      </section>
      <ListingsExplorer initial={{ ...DEFAULT_FILTERS, ...preset }} preset={preset} lockSociety />
    </>
  );
}
