"use client";
import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { waLink, formToMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "select" | "textarea" | "date";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  full?: boolean;
  defaultValue?: string;
  min?: string;
};

/**
 * Lead form with no backend: on submit it opens WhatsApp (wa.me) with a pre-filled
 * message containing the answers, fires a `form_submit` event and shows a success state.
 */
export function LeadForm({ formName, title, fields, submitLabel = "Send on WhatsApp", dark = false, className = "", columns = 2 }: { formName: string; title: string; fields: Field[]; submitLabel?: string; dark?: boolean; className?: string; columns?: 1 | 2 }) {
  const uid = useId();
  const [sent, setSent] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    fields.forEach((f) => (values[f.label] = String(fd.get(f.name) ?? "")));
    const url = waLink(formToMessage(title, values));
    track("form_submit", { form: formName });
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
    e.currentTarget.reset();
  }

  const labelCls = dark ? "label text-white/60" : "label";
  const inputCls = dark ? "input border-white/15 bg-white/5 text-white placeholder:text-white/35 focus:border-bronze-300 [&>option]:text-navy" : "input";

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-8 text-center" role="status" aria-live="polite">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }} className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1FAF54] text-white">
              <Icon name="check" size={30} />
            </motion.span>
            <h3 className={`mt-5 text-2xl ${dark ? "text-white" : ""}`}>Thank you!</h3>
            <p className={`mt-2 max-w-sm text-sm ${dark ? "text-white/70" : "text-navy/65"}`}>
              WhatsApp has opened with your details pre-filled — just press send. Our team replies within 24 hours.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href={sent} target="_blank" rel="noopener noreferrer" className="btn-wa"><Icon name="whatsapp" size={18} /> Open WhatsApp again</a>
              <button type="button" onClick={() => setSent(null)} className={dark ? "btn-ghost-light" : "btn-outline"}>Send another</button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className={`grid gap-4 ${columns === 2 ? "sm:grid-cols-2" : ""}`} aria-label={title}>
            {fields.map((f) => {
              const id = `${uid}-${f.name}`;
              const span = f.full || f.type === "textarea" ? "sm:col-span-2" : "";
              return (
                <div key={f.name} className={span}>
                  <label htmlFor={id} className={labelCls}>
                    {f.label} {f.required && <span className="text-bronze" aria-hidden="true">*</span>}
                  </label>
                  {f.type === "select" ? (
                    <select id={id} name={f.name} required={f.required} defaultValue={f.defaultValue ?? ""} className={inputCls}>
                      <option value="" disabled>Select…</option>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea id={id} name={f.name} required={f.required} placeholder={f.placeholder} rows={3} defaultValue={f.defaultValue} className={inputCls} />
                  ) : (
                    <input id={id} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} defaultValue={f.defaultValue} min={f.min} className={inputCls} autoComplete={f.type === "tel" ? "tel" : f.name === "name" ? "name" : f.type === "email" ? "email" : "off"} />
                  )}
                </div>
              );
            })}
            <div className={columns === 2 ? "sm:col-span-2" : ""}>
              <button type="submit" className="btn-bronze w-full py-3.5">
                <Icon name="whatsapp" size={18} /> {submitLabel}
              </button>
              <p className={`mt-2.5 text-center text-[11.5px] ${dark ? "text-white/45" : "text-navy/50"}`}>No spam. Your details go straight to our team on WhatsApp.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
