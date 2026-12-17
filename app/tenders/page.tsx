import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { StatusPill } from "@/components/StatusPill";
import { Reveal } from "@/components/Reveal";
import { LeadForm } from "@/components/LeadForm";
import { Icon } from "@/components/Icon";
import { tenders } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tenders & Government Projects",
  description: "Kharal's Ventures government contracting: civil works, renovation, roads and water supply projects for public-sector departments in Islamabad and Rawalpindi.",
  alternates: { canonical: "/tenders" },
};

export default function TendersPage() {
  const rows = tenders.tenders;
  const counts = ["Bidding", "Ongoing", "Awarded", "Completed"].map((s) => ({ s, n: rows.filter((r) => r.status === s).length }));
  return (
    <>
      <PageHero
        eyebrow="Government contracting"
        title={<>Tenders &amp; <em className="em">Govt. projects</em></>}
        lead="Registered contractor delivering civil, renovation and infrastructure works for federal and provincial departments — on time and fully documented."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=70"
      />
      <section className="section">
        <div className="container">
          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {counts.map((c) => (
              <div key={c.s} className="flex items-center justify-between rounded-card bg-white p-5 shadow-card">
                <StatusPill status={c.s} />
                <span className="font-serif text-3xl">{c.n}</span>
              </div>
            ))}
          </div>
          <Reveal className="overflow-hidden rounded-card bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <caption className="sr-only">Tenders and government projects</caption>
                <thead className="bg-navy text-[11px] uppercase tracking-[0.12em] text-white/80">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">Reference</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Project</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Department</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Location</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Value</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Year</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((r) => (
                    <tr key={r.ref} className="transition hover:bg-ivory-50">
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-[12px] text-navy/60">{r.ref}</td>
                      <td className="px-5 py-4 font-semibold text-navy">{r.title}</td>
                      <td className="px-5 py-4 text-navy/70">{r.department}</td>
                      <td className="px-5 py-4 text-navy/70">{r.location}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-semibold">{r.value}</td>
                      <td className="px-5 py-4 text-navy/70">{r.year}</td>
                      <td className="px-5 py-4"><StatusPill status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-4 text-xs text-navy/45">Sample entries (marked *) — replace with actual tender references and values.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-3">
          <div>
            <SectionHeading eyebrow="Capabilities" title={<>What we <em className="em">deliver</em></>} />
            <ul className="space-y-3">
              {tenders.capabilities.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-navy/80"><Icon name="check" size={18} className="shrink-0 text-bronze" /> {c}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Registrations" title={<>Compliance &amp; <em className="em">credentials</em></>} />
            <ul className="space-y-3">
              {tenders.registrations.map((c) => (
                <li key={c} className="flex gap-3 rounded-soft bg-ivory-50 px-4 py-3 text-sm font-medium"><Icon name="file" size={18} className="shrink-0 text-bronze" /> {c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[18px] border border-line bg-ivory-50 p-6">
            <h2 className="mb-5 text-2xl">Invite us to bid</h2>
            <LeadForm
              columns={1}
              formName="tender_invite"
              title="Tender / project enquiry"
              submitLabel="Send enquiry"
              fields={[
                { name: "name", label: "Name / designation", required: true },
                { name: "org", label: "Department / organisation", required: true },
                { name: "phone", label: "Phone", type: "tel", required: true },
                { name: "details", label: "Tender reference or scope", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
