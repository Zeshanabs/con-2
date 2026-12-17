import Image from "next/image";
import type { ReactNode } from "react";

/** Inner-page header: eyebrow, serif title, lead and optional image on the right. */
export function PageHero({ eyebrow, title, lead, image, children }: { eyebrow: string; title: ReactNode; lead?: ReactNode; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-bronze/10 blur-3xl" />
      <div className={`container relative grid items-center gap-10 py-14 md:py-20 ${image ? "lg:grid-cols-[1.1fr_.9fr]" : ""}`}>
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[2.2rem] leading-[1.12] md:text-5xl">{title}</h1>
          {lead && <p className="mt-5 text-base leading-relaxed text-navy/70 md:text-[17px]">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden h-[380px] overflow-hidden shadow-soft lg:block" style={{ borderRadius: "220px 220px 16px 16px" }}>
            <Image src={image} alt="" fill priority sizes="40vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
