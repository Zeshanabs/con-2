import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { Icon } from "@/components/Icon";
import { WaLink } from "@/components/WaLink";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Kharal's Ventures",
  description: `Call or WhatsApp ${site.phone}, email ${site.email}, or visit our offices in Gulberg Residencia and DHA Phase 2, Islamabad.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s talk <em className="em">property</em></>} lead="WhatsApp is the fastest way to reach us — we reply within 24 hours, usually much sooner." />
      <section className="section">
        <div className="container grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <a href={`tel:${site.phoneIntl}`} className="flex items-center gap-4 rounded-card bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white"><Icon name="phone" size={22} /></span>
              <span><span className="block text-[11px] font-semibold uppercase tracking-wider text-navy/50">Call</span><span className="text-lg font-semibold">{site.phone}</span></span>
            </a>
            <WaLink source="contact_page" text="Hi Kharal's Ventures!" className="flex items-center gap-4 rounded-card bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1FAF54] text-white"><Icon name="whatsapp" size={22} /></span>
              <span><span className="block text-[11px] font-semibold uppercase tracking-wider text-navy/50">WhatsApp</span><span className="text-lg font-semibold">{site.phone}</span></span>
            </WaLink>
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-card bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bronze text-white"><Icon name="mail" size={22} /></span>
              <span><span className="block text-[11px] font-semibold uppercase tracking-wider text-navy/50">Email</span><span className="text-lg font-semibold">{site.email}</span></span>
            </a>
            {site.offices.map((o) => (
              <div key={o.label} className="rounded-card bg-white p-6 shadow-card">
                <p className="flex items-center gap-2 font-semibold"><Icon name="pin" size={18} className="text-bronze" /> {o.label}</p>
                <p className="mt-1 text-sm text-navy/65">{o.address}</p>
                <a href={`https://www.openstreetmap.org/?mlat=${o.lat}&mlon=${o.lng}#map=16/${o.lat}/${o.lng}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-bronze hover:underline">Open map <Icon name="arrowRight" size={14} /></a>
              </div>
            ))}
            <p className="px-1 text-sm text-navy/55"><Icon name="clock" size={15} className="mr-1.5 inline -translate-y-px" />{site.hours}</p>
          </div>
          <div className="rounded-[18px] bg-white p-6 shadow-soft md:p-10">
            <h2 className="text-2xl md:text-3xl">Send us a <em className="em">message</em></h2>
            <p className="mb-6 mt-2 text-sm text-navy/60">Your message opens in WhatsApp, pre-filled and ready to send.</p>
            <LeadForm
              formName="contact"
              title="Website enquiry"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "phone", label: "Phone", type: "tel", required: true },
                { name: "email", label: "Email", type: "email" },
                { name: "topic", label: "I'm interested in", type: "select", required: true, options: ["Buying", "Renting", "Selling / listing", "Construction", "New projects", "Tenders / govt. work", "Other"] },
                { name: "message", label: "Message", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
