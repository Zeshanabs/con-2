import Image from "next/image";
import { Icon } from "./Icon";

type T = { name: string; role: string; photo: string; rating: number; quote: string };
export function TestimonialCard({ t }: { t: T }) {
  return (
    <figure className="flex h-full flex-col rounded-card bg-ivory-50 p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon key={i} name="star" size={15} className={i < t.rating ? "fill-bronze text-bronze" : "text-navy/20"} />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 font-serif text-[15.5px] italic leading-relaxed text-navy/85">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
          <Image src={t.photo} alt="" fill sizes="44px" className="object-cover" />
        </span>
        <span>
          <span className="block text-sm font-bold text-navy">{t.name}</span>
          <span className="block text-[12px] text-navy/55">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
