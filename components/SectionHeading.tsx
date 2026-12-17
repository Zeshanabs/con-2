import type { ReactNode } from "react";
/** Section title: eyebrow + serif heading. Wrap emphasis words in <em className="em"> for bronze italic. */
export function SectionHeading({ eyebrow, title, lead, align = "left", light = false, action }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; align?: "left" | "center"; light?: boolean; action?: ReactNode }) {
  return (
    <div className={`mb-10 flex flex-col gap-4 md:mb-12 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className={`eyebrow ${light ? "text-bronze-300" : ""}`}>{eyebrow}</p>}
        <h2 className={`mt-3 text-3xl leading-tight md:text-[2.6rem] ${light ? "text-white" : ""}`}>{title}</h2>
        {lead && <p className={`mt-4 text-[15px] leading-relaxed ${light ? "text-white/70" : "text-navy/65"}`}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}
