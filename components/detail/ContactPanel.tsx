"use client";
import Image from "next/image";
import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Listing } from "@/lib/types";
import { site } from "@/lib/data";
import { priceLabel } from "@/lib/format";
import { waLink, formToMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { Icon } from "../Icon";

const SLOTS = ["10:00 am", "12:00 pm", "2:00 pm", "4:00 pm", "6:00 pm"];

/** Agent card (Call / WhatsApp / Email) + "Schedule a visit" date picker. Sticky on desktop. */
export function ContactPanel({ listing: l, pageUrl }: { listing: Listing; pageUrl: string }) {
  const uid = useId();
  // Dates are computed on the client (avoids server/client date mismatch on static pages).
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => {
    const out: Date[] = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 1; i <= 14; i++) out.push(new Date(d.getTime() + i * 86400000));
    setDays(out);
  }, []);
  const [day, setDay] = useState<number>(0);
  const [slot, setSlot] = useState(SLOTS[1]);
  const [sent, setSent] = useState(false);

  const enquiry = `Hi Kharal's, I'm interested in "${l.title}" (${priceLabel(l.price, l.purpose)}, ref ${l.id}).\n${pageUrl}`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!days.length) return;
    const fd = new FormData(e.currentTarget);
    const date = days[day].toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const msg = formToMessage("Visit request", { Property: `${l.title} (ref ${l.id})`, Date: date, Time: slot, Name: String(fd.get("name")), Phone: String(fd.get("phone")) });
    track("form_submit", { form: "schedule_visit", listing: l.id });
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <div className="space-y-5">
      {/* Agent card */}
      <div className="rounded-card bg-white p-6 shadow-soft">
        <p className="text-2xl font-bold tracking-tight">{priceLabel(l.price, l.purpose)}</p>
        <p className="mt-1 text-[13px] text-navy/55">Ref {l.id} · {l.areaLabel}</p>
        <div className="mt-5 flex items-center gap-3 border-t border-line pt-5">
          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-bronze/30">
            <Image src={site.agent.photo} alt="" fill sizes="56px" className="object-cover" />
          </span>
          <div>
            <p className="font-bold text-navy">{site.agent.name}</p>
            <p className="text-[12.5px] text-navy/55">{site.agent.role}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[11.5px] font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Replies within 24h</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <a href={`tel:${site.phoneIntl}`} onClick={() => track("call_click", { listing: l.id })} className="btn-outline flex-col gap-1 px-2 py-3 text-[12px]">
            <Icon name="phone" size={18} /> Call
          </a>
          <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "listing_agent_card", listing: l.id })} className="btn-wa flex-col gap-1 px-2 py-3 text-[12px]">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${l.title} (${l.id})`)}&body=${encodeURIComponent(enquiry)}`} onClick={() => track("email_click", { listing: l.id })} className="btn-outline flex-col gap-1 px-2 py-3 text-[12px]">
            <Icon name="mail" size={18} /> Email
          </a>
        </div>
      </div>

      {/* Schedule a visit */}
      <div className="rounded-card bg-white p-6 shadow-card">
        <h2 className="flex items-center gap-2 text-lg"><Icon name="calendar" size={20} className="text-bronze" /> Schedule a visit</h2>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center" role="status">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF54] text-white"><Icon name="check" size={26} /></span>
              <p className="mt-4 font-semibold">Visit request ready on WhatsApp</p>
              <p className="mt-1 text-sm text-navy/60">{days[day]?.toDateString()} at {slot}. Press send in WhatsApp and we&apos;ll confirm.</p>
              <button type="button" className="btn-outline mt-4" onClick={() => setSent(false)}>Change time</button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 space-y-4">
              <fieldset>
                <legend className="label">Pick a day</legend>
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
                  {days.length === 0 && Array.from({ length: 6 }).map((_, i) => <span key={i} className="skeleton h-[68px] w-14 shrink-0 rounded-soft" />)}
                  {days.map((d, i) => {
                    const on = i === day;
                    return (
                      <button key={i} type="button" onClick={() => setDay(i)} aria-pressed={on} aria-label={d.toDateString()} className={`flex w-14 shrink-0 flex-col items-center rounded-soft border py-2 transition ${on ? "border-navy bg-navy text-white" : "border-line hover:border-navy/40"} ${d.getDay() === 0 ? "opacity-60" : ""}`}>
                        <span className="text-[10px] font-semibold uppercase">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                        <span className="font-serif text-lg leading-tight">{d.getDate()}</span>
                        <span className="text-[10px]">{d.toLocaleDateString("en-GB", { month: "short" })}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <fieldset>
                <legend className="label">Time</legend>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((s) => (
                    <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={`chip ${slot === s ? "chip-active" : ""}`}>{s}</button>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-n`} className="label">Name</label>
                  <input id={`${uid}-n`} name="name" required autoComplete="name" className="input" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor={`${uid}-p`} className="label">Phone</label>
                  <input id={`${uid}-p`} name="phone" type="tel" required autoComplete="tel" className="input" placeholder="03XX-XXXXXXX" />
                </div>
              </div>
              <button type="submit" className="btn-bronze w-full py-3.5"><Icon name="calendar" size={18} /> Request visit</button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Mobile sticky bar on the property page: price + Call + WhatsApp. */
export function MobileContactBar({ listing: l, pageUrl }: { listing: Listing; pageUrl: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[950] flex items-center gap-2 border-t border-line bg-white/95 px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-2.5 backdrop-blur lg:hidden">
      <p className="mr-auto min-w-0 truncate text-[15px] font-bold">{priceLabel(l.price, l.purpose)}</p>
      <a href={`tel:${site.phoneIntl}`} onClick={() => track("call_click", { listing: l.id, source: "mobile_bar" })} className="btn-outline px-4 py-3 text-[13px]"><Icon name="phone" size={16} /> Call</a>
      <a href={waLink(`Hi Kharal's, I'm interested in "${l.title}" (ref ${l.id}).\n${pageUrl}`)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "listing_mobile_bar", listing: l.id })} className="btn-wa px-4 py-3 text-[13px]"><Icon name="whatsapp" size={16} /> WhatsApp</a>
    </div>
  );
}
