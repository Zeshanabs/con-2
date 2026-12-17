import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon, type IconName } from "@/components/Icon";
import { WaLink } from "@/components/WaLink";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sell or Rent Out Your Property in Islamabad",
  description: "List your house, plot or commercial property with Kharal's Ventures. Free valuation, professional photos, verified buyers and documented transfers.",
  alternates: { canonical: "/sell" },
};

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "phone", title: "Share details", text: "Fill the form or WhatsApp us a few photos and your expected price." },
  { icon: "tag", title: "Free valuation", text: "We compare recent deals in your block and suggest a realistic price." },
  { icon: "sparkle", title: "Shoot & list", text: "Professional photos, a verified badge and promotion to our buyer list." },
  { icon: "users", title: "Meet buyers", text: "We screen enquiries and arrange visits only with serious buyers." },
  { icon: "shield", title: "Documented close", text: "Token agreement, transfer and payment handled transparently." },
];

export default function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="Sell with us"
        title={<>Sell or rent out your property — <em className="em">faster, safer</em></>}
        lead="List with Kharal's and reach verified buyers and tenants across Islamabad and Rawalpindi. We handle valuation, photos, viewings and paperwork."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=70"
      >
        <div className="flex flex-wrap gap-3">
          <a href="#list-form" className="btn-navy"><Icon name="plus" size={16} /> List your property</a>
          <WaLink source="sell_hero" text="Hi Kharal's, I want to sell / rent out my property." className="btn-wa"><Icon name="whatsapp" size={18} /> WhatsApp us</WaLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading align="center" eyebrow="How it works" title={<>Five simple <em className="em">steps</em></>} />
          <Reveal stagger className="grid gap-5 md:grid-cols-5">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-card bg-white p-6 shadow-card">
                <span className="absolute right-4 top-3 font-serif text-3xl text-ivory-200">{i + 1}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white"><Icon name={s.icon} size={22} /></span>
                <h3 className="mt-5 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{s.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="list-form" className="section scroll-mt-24 bg-white">
        <div className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">List your property</p>
            <h2 className="mt-3 text-3xl md:text-[2.5rem]">Tell us about your <em className="em">property</em></h2>
            <p className="mt-4 text-[15px] leading-relaxed text-navy/65">Submitting opens WhatsApp with your details so our team can respond straight away. Prefer to talk? Call {site.phone}.</p>
            <ul className="mt-8 space-y-4">
              {["No listing fee — commission only on a successful deal*", "Your number is never shown publicly", "Verified badge after document check", "Weekly update on enquiries and visits"].map((t) => (
                <li key={t} className="flex gap-3 text-sm text-navy/80"><Icon name="check" size={18} className="shrink-0 text-bronze" /> {t}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-navy/45">* Commission terms are placeholder text — confirm with the client.</p>
          </div>
          <div className="rounded-[18px] border border-line bg-ivory-50 p-6 md:p-8">
            <LeadForm
              formName="sell_list_property"
              title="New property listing request"
              submitLabel="Submit listing on WhatsApp"
              fields={[
                { name: "name", label: "Owner name", required: true, placeholder: "Full name" },
                { name: "phone", label: "Phone", type: "tel", required: true, placeholder: "03XX-XXXXXXX" },
                { name: "purpose", label: "I want to", type: "select", required: true, options: ["Sell", "Rent out"] },
                { name: "type", label: "Property type", type: "select", required: true, options: ["House", "Upper / lower portion", "Plot", "Apartment", "Commercial", "Farmhouse"] },
                { name: "location", label: "Location", required: true, placeholder: "Society, block / sector" },
                { name: "area", label: "Area", placeholder: "e.g. 10 Marla" },
                { name: "price", label: "Expected price (PKR)", placeholder: "e.g. 3.2 Crore", full: true },
                { name: "notes", label: "Anything else?", type: "textarea", placeholder: "Corner, park facing, possession status…" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
