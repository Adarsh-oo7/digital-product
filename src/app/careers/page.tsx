import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, GitBranch, Globe, MonitorCheck, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/business";
import CareerApplicationForm from "./CareerApplicationForm";

const path = "/careers";
export const metadata = pageMetadata({
  title: "Full-Stack Development Internship in Thiruvananthapuram | DPS Careers",
  description: "Apply for the three-month Full-Stack Development Internship at Digital Product Solutions in Korani, Thiruvananthapuram. Hybrid or remote software testing, QA and development support.",
  path,
  absoluteTitle: true,
});

const responsibilities = [
  { icon: MonitorCheck, title: "Test real software", description: "Carry out basic manual testing, reproduce bugs, check responsive layouts and document clear steps to reproduce issues." },
  { icon: Code2, title: "Support development", description: "Assist with scoped frontend and backend fixes, API testing, documentation and small features under developer guidance." },
  { icon: GitBranch, title: "Learn engineering workflows", description: "Practise Git, code review, debugging and release checks while working with the team on clearly assigned tasks." },
];

export default function CareersPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
      { "@type": "ListItem", position: 2, name: "Careers", item: SITE_URL + path },
    ],
  };

  return (
    <div id="dps-careers" className="min-h-screen bg-gradient-to-b from-[#eff1ff] via-white to-gray-50 pt-28 sm:pt-32 pb-16">
      <style>{`body:has(#dps-careers) { cursor: auto; }`}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="text-blue-800 underline-offset-4 hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Careers</span>
        </nav>
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#142249] via-[#1d3270] to-[#4635a1] p-6 text-white shadow-lg sm:p-10 md:grid md:grid-cols-[1.4fr_1fr] md:gap-8 md:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" /> Internship Opening at DPS
            </p>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">Full-Stack Development Internship</h1>
            <p className="mb-6 max-w-2xl text-base leading-relaxed text-indigo-100 sm:text-lg">Learn through hands-on software testing, frontend and backend development support, and practical engineering tasks with Digital Product Solutions.</p>
            <a href="#apply" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold !text-indigo-900 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white hover:bg-indigo-50">
              Apply for the internship <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
          <aside className="mt-8 min-w-0 rounded-2xl border border-white/20 bg-white/10 p-5 md:mt-0 sm:p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-indigo-200">Current opportunity</p>
            <h2 className="mb-4 text-2xl font-bold text-white">Full-Stack Development Intern</h2>
            <dl className="space-y-3 text-sm text-indigo-100">
              <div className="flex justify-between gap-4 border-b border-white/15 pb-3"><dt>Duration</dt><dd className="font-semibold text-white">3 months</dd></div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-3"><dt>Work mode</dt><dd className="text-right font-semibold text-white">Hybrid or remote</dd></div>
              <div className="flex justify-between gap-4 border-b border-white/15 pb-3"><dt>Compensation</dt><dd className="text-right font-semibold text-white">₹0–₹3,000/month*</dd></div>
              <div className="flex justify-between gap-4"><dt>Location</dt><dd className="text-right font-semibold text-white">Korani, Thiruvananthapuram</dd></div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-indigo-100">*Project-dependent stipend, not guaranteed. Details agreed before starting.</p>
          </aside>
        </section>

        <section className="mt-12" aria-labelledby="role-heading">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Internship scope</p>
          <h2 id="role-heading" className="mb-3 text-3xl font-bold tracking-tight text-gray-900">What you will work on</h2>
          <p className="mb-6 max-w-3xl text-gray-700">This is a learning-oriented internship with supervised support tasks and hands-on exposure to real projects. It is suitable for people starting out in full-stack development, software testing and quality assurance.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {responsibilities.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon aria-hidden="true" className="h-6 w-6" /></div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-700">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">What helps you get started</h2>
            <ul className="space-y-3 text-sm leading-relaxed text-gray-700 sm:text-base">
              {[
                "Basic familiarity with HTML, CSS, JavaScript or a programming language.",
                "Interest in learning how frontend interfaces, backend APIs and databases work together.",
                "Curiosity about finding bugs, writing clear test steps and learning Git.",
                "Willingness to ask questions, accept feedback and communicate clearly.",
              ].map((text) => <li key={text} className="flex items-start gap-3"><CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><span>{text}</span></li>)}
            </ul>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Before you apply</h2>
            <p className="mb-3 leading-relaxed text-gray-700">The internship runs for three months and may be hybrid or remote. The project-dependent stipend ranges from ₹0 to ₹3,000 per month and is not guaranteed. We will discuss the project scope, stipend, working schedule and any office attendance before confirming an internship.</p>
            <p className="mb-3 leading-relaxed text-gray-700">Submitting an application does not guarantee an interview, an internship or future employment.</p>
            <p className="text-sm text-gray-700">See the kinds of products our team develops in <Link href="/work" className="font-semibold text-blue-800 underline">our real project case studies</Link>.</p>
          </article>
        </section>

        <section id="apply" aria-labelledby="apply-heading" className="mt-12 scroll-mt-32 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-8 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-9">
          <div className="mb-8 lg:mb-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">Apply directly</p>
            <h2 id="apply-heading" className="mb-3 text-3xl font-bold tracking-tight text-gray-900">Send your application</h2>
            <p className="mb-5 leading-relaxed text-gray-700">Tell us a little about yourself and upload your CV. Our authorised recruitment team can review your application and contact you about the opportunity.</p>
            <div className="space-y-4 rounded-2xl bg-blue-50 p-5 text-sm text-gray-800">
              <div className="flex items-start gap-3"><Globe className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" /><p><strong>Hybrid or remote:</strong> discuss arrangements before accepting an offer.</p></div>
              <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" /><p><strong>Private application:</strong> submit only recruitment-related information. Use a PDF CV without government ID numbers, bank details, medical information or other unnecessary sensitive data.</p></div>
            </div>
          </div>
          <CareerApplicationForm />
        </section>
      </div>
    </div>
  );
}
