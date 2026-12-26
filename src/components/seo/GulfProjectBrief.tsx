"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/business";

const examples = [
  {
    title: "NOVORA Global Health",
    outcome: "Recruitment websites for multiple markets. See how the same brand is presented across country sites.",
    href: "/work/novora-global-health",
  },
  {
    title: "BuilDwellz",
    outcome: "A construction portfolio and a direct enquiry path. A useful reference for developers and contractors planning a project showcase.",
    href: "/work/buildwellz",
  },
  {
    title: "Care N Cure Group, Perth",
    outcome: "A home-care service website for an overseas team. See how visitors can find services and contact the provider.",
    href: "/work/care-n-cure-australia",
  },
];

export default function GulfProjectBrief({ region }: { region: "uae" | "gcc" }) {
  const uae = region === "uae";
  const market = uae ? "UAE" : "GCC";
  const project = uae ? "a UAE project" : "a GCC project";
  const message = `Hi Digital Product Solutions, I would like ${project} estimate.\n${uae ? "Emirate" : "Country"}: \nProject or workflow: \nLanguages: \nTarget date: `;
  return (
    <>
      <section aria-label={`${market} project enquiries`} className="mb-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Get {project} estimate</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Share your {uae ? "emirate" : "country"}, what you want to build, the languages you need and your target date. We&apos;ll use that to scope the first release.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={whatsappUrl(message)} onClick={() => track("whatsapp_click", { page: `/${region}`, location: "gulf_project_brief" })} className="rounded-lg bg-blue-700 px-4 py-3 font-semibold !text-white hover:bg-blue-800">
            Open a WhatsApp project brief
          </a>
          <Link href={`/contact?service=website&market=${region}#enquiry`} onClick={() => track("estimate_start", { page: `/${region}`, location: "gulf_project_brief" })} className="rounded-lg border border-blue-300 bg-white px-4 py-3 font-semibold text-blue-800 hover:bg-blue-100">
            Use the prefilled enquiry form
          </Link>
        </div>
        <div className="mt-6 border-t border-blue-200 pt-5">
          <h3 className="text-base font-semibold text-slate-900">For digital and creative agencies in {uae ? "the UAE" : "the Gulf"}</h3>
          <p className="mt-2 text-sm text-slate-700">If you already manage the client relationship, send one pilot build brief. Agree the design handoff, staging checks, client communication, confidentiality and repository handover before work begins. We provide remote delivery from Kerala, not an overseas office.</p>
          <Link href={`/contact?service=web-development&market=${region}&audience=agency#enquiry`} onClick={() => track("estimate_start", { page: `/${region}`, location: "gulf_agency_brief" })} className="mt-3 inline-block font-semibold text-blue-800 hover:underline">Discuss an agency delivery project →</Link>
        </div>
      </section>
      <section aria-labelledby="gulf-project-examples" className="mb-10">
        <h2 id="gulf-project-examples" className="mb-2 text-xl font-bold text-slate-900">Relevant work from our Kerala team</h2>
        <p className="mb-4 text-sm text-slate-600">Explore projects from India and overseas that share requirements common to Gulf buyers.</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {examples.map(({ title, outcome, href }) => (
            <div key={href} className="rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="my-2 text-sm text-slate-600">{outcome}</p>
              <Link href={href} className="text-sm font-semibold text-blue-700 hover:underline">Read the {title} case study</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
