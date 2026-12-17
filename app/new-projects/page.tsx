import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { LeadForm } from "@/components/LeadForm";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "New Projects in Islamabad — Instalment Plans",
  description: "New apartments, villas, farm plots and commercial projects in Islamabad with down-payment and monthly instalment plans.",
  alternates: { canonical: "/new-projects" },
};

export default function NewProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="New projects"
        title={<>Book today, pay in <em className="em">easy instalments</em></>}
        lead="Curated launches from Kharal's in-house construction and trusted partner developers — every project checked for approvals before we market it."
        image="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1600&q=70"
      />
      <section className="section">
        <div className="container">
          <Reveal stagger className="grid gap-8">
            {projects.map((p) => (
              <div key={p.slug} id={p.slug} className="scroll-mt-24">
                <ProjectCard project={p} wide />
              </div>
            ))}
          </Reveal>
          <p className="mt-6 text-center text-xs text-navy/45">Sample projects and payment plans for demonstration (marked *). Replace with approved projects before launch.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Register interest</p>
            <h2 className="mt-3 text-3xl md:text-[2.4rem]">Get launch prices <em className="em">first</em></h2>
            <p className="mt-4 text-[15px] text-navy/65">Pre-launch inventory often sells out before public release. Leave your details and we&apos;ll WhatsApp you floor plans and payment schedules.</p>
          </div>
          <div className="rounded-[18px] border border-line bg-ivory-50 p-6 md:p-8">
            <LeadForm
              formName="new_project_interest"
              title="New project enquiry"
              submitLabel="Send me payment plans"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "phone", label: "Phone", type: "tel", required: true },
                { name: "project", label: "Project", type: "select", required: true, options: [...projects.map((p) => p.name), "Any / not sure"] },
                { name: "budget", label: "Budget", type: "select", options: ["Under 1 Crore", "1 – 3 Crore", "3 – 6 Crore", "6 Crore +"] },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
