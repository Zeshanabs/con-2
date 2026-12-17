import Image from "next/image";
import type { Project } from "@/lib/types";
import { formatPKR } from "@/lib/format";
import { Icon } from "./Icon";
import { WaLink } from "./WaLink";

/** New-project card with payment-plan summary (down payment %, monthly instalments). */
export function ProjectCard({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-soft ${wide ? "md:flex-row" : ""}`}>
      <div className={`relative overflow-hidden ${wide ? "aspect-[4/3] md:aspect-auto md:w-[44%]" : "aspect-[16/11]"}`}>
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 420px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="pill absolute left-3 top-3 bg-white/95 text-[10px] text-navy shadow-card">{p.status}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[12px] font-medium text-navy/55">
          <Icon name="pin" size={13} className="mr-1 inline -translate-y-px" />
          {p.location}
        </p>
        <h3 className="mt-1.5 text-xl leading-snug">{p.name}</h3>
        <p className="mt-1 text-[13px] text-navy/60">{p.units}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-soft bg-ivory p-3 text-center">
          <div>
            <p className="font-serif text-lg text-navy">{p.downPayment}%</p>
            <p className="text-[10.5px] font-medium uppercase tracking-wider text-navy/55">Down</p>
          </div>
          <div className="border-x border-line">
            <p className="font-serif text-lg text-navy">{p.months}</p>
            <p className="text-[10.5px] font-medium uppercase tracking-wider text-navy/55">Months</p>
          </div>
          <div>
            <p className="font-serif text-lg text-navy">{formatPKR(p.monthlyFrom, { short: true })}</p>
            <p className="text-[10.5px] font-medium uppercase tracking-wider text-navy/55">Monthly</p>
          </div>
        </div>
        {wide && (
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-navy/75">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <Icon name="check" size={14} className="text-bronze" /> {f}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-navy/50">Starting from</p>
            <p className="text-lg font-bold text-navy">{formatPKR(p.priceFrom)}</p>
          </div>
          <WaLink source={`project_${p.slug}`} text={`Hi Kharal's, please share the payment plan for ${p.name} (${p.location}).`} className="btn-navy px-4 py-2.5 text-[13px]">
            Payment plan
          </WaLink>
        </div>
        {wide && <p className="mt-3 text-[11.5px] text-navy/45">Possession: {p.possession} · Developer: {p.developer}</p>}
      </div>
    </article>
  );
}
