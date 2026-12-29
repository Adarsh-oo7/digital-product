import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/seo/CtaBand";
import WorkStoriesBand from "@/components/seo/WorkStoriesBand";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata = pageMetadata({
  title: "Web, Software, App & AI Development Services in Kerala | DPS",
  description: "Choose the right website, online store, custom CRM, mobile app, AI automation or SEO service. Kerala developers, real project examples and a written estimate.",
  path: "/services",
  absoluteTitle: true,
});

const solutions = [
  { title: "Business websites & web development", need: "For a business that needs more relevant inquiries, a clear service catalogue or a website redesign. Scope mobile pages, forms, WhatsApp, domain and content handover.", href: "/website-development-kerala", label: "Website development in Kerala", related: [{href:"/website-development-cost-kerala",label:"Website costs and scope"},{href:"/web-development-thrissur",label:"Thrissur and Chalakudy website projects"}] },
  { title: "E-commerce & online stores", need: "For retailers moving from WhatsApp or Instagram to a catalogue, stock management and online checkout. Choose a standard seller platform or a custom store.", href: "/ecommerce-website-development-kerala", label: "Custom e-commerce development", related:[{href:"/ecommerce-website-cost-kerala",label:"Compare e-commerce costs"},{href:"/work/kerala-sellers",label:"Kerala Sellers platform case study"}] },
  { title: "Custom software, CRM & integrations", need: "For businesses losing time to spreadsheets, manual follow-ups or disconnected systems. We scope user access, workflow rules, data migration, integrations and reporting.", href:"/software-development",label:"Custom software development",related:[{href:"/crm-software-kerala",label:"CRM and industry workflows"},{href:"/business-automation",label:"Business process automation"}] },
  { title: "Mobile applications & SaaS products", need: "For founders or operations teams needing Android, iOS or browser-based products with logins, dashboards and backend APIs. Agree the first release and acceptance tests.", href:"/app-development-kerala",label:"Mobile app development in Kerala",related:[{href:"/saas-development-company-kerala",label:"SaaS development"},{href:"/work/kpsc-master",label:"Bilingual education SaaS case study"}] },
  { title: "AI assistants & WhatsApp automation", need: "For teams answering repeat enquiries, handling documents or manually routing leads. Define approved knowledge, human escalation, data access and ongoing provider costs before launch.", href:"/ai-powered-solutions",label:"AI-powered solutions",related:[{href:"/ai-agent-rag-development-india",label:"AI agents and RAG development"},{href:"/whatsapp-automation-kerala",label:"WhatsApp Business automation"}] },
  { title: "Search visibility & digital marketing", need: "For businesses whose website is not reaching the people looking for their services. Review crawlability, local search, landing pages and enquiry tracking before choosing organic SEO or paid campaigns.", href:"/seo-services",label:"Technical and organic SEO",related:[{href:"/local-seo-kerala",label:"Local Google Maps SEO"},{href:"/google-ads-management-kerala",label:"Google Ads management"},{href:"/ai-search-seo-kerala",label:"AI search visibility"},{href:"/social-media-management",label:"Social media management"}] },
  { title: "Website maintenance & performance", need: "For owners with an existing website who need bug fixes, safe updates or speed improvements. We review the current stack, account ownership and backup plan before quoting.", href:"/website-maintenance-kerala",label:"Website maintenance in Kerala",related:[] },
  { title: "UI/UX design & custom APIs", need: "For a new product or a system that needs a better interface or integration. Agree user journeys, prototypes, API requirements and validation before development.", href:"/contact#enquiry",label:"Discuss a design or integration brief",related:[{href:"/software-development",label:"Backend and application development"}] },
  { title: "Development partners for agencies", need: "For agencies or overseas teams needing a scoped implementation partner. Define the stack, approval process, project ownership and handover requirements before work starts.", href:"/outsource-web-development-kerala",label:"Outsource web development to Kerala",related:[{href:"/white-label-web-development-india",label:"White-label development"},{href:"/dedicated-developer-team-kerala",label:"Dedicated developer team"}] },
];

export default function Page() {
  return (
    <section className="min-h-screen bg-white pt-28 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <Breadcrumbs items={[{name:"Home",href:"/"},{name:"Services",href:"/services"}]} />
        <header className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-700 mb-3">Digital Product Solutions · Korani, Thiruvananthapuram</p>
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">Website, software, app &amp; AI development services in Kerala</h1>
          <p className="text-lg text-gray-600">Choose the service that fits the problem you need to solve. Work directly with our Kerala development team, review a written scope, and agree hosting, integrations and handover before the build starts.</p>
          <div className="mt-6 flex justify-center flex-wrap gap-4">
            <Link href="/contact#enquiry" className="rounded-xl bg-orange-600 px-6 py-3 text-white font-semibold">Request a project estimate</Link>
            <Link href="/work" className="rounded-xl border border-gray-300 px-6 py-3 text-gray-800 font-semibold">See real projects</Link>
          </div>
        </header>
        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map(s=>(
            <section key={s.href} className="rounded-2xl border border-gray-200 bg-gray-50 p-7">
              <h2 className="font-bold text-xl text-gray-900 mb-3">{s.title}</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">{s.need}</p>
              <Link className="font-semibold text-orange-700 hover:underline" href={s.href}>{s.label} →</Link>
              {s.related.length>0 && <ul className="mt-3 space-y-2 text-sm">{s.related.map(r=><li key={r.href}><Link className="text-gray-700 underline" href={r.href}>{r.label}</Link></li>)}</ul>}
            </section>
          ))}
        </div>
        <section className="rounded-2xl border border-orange-200 bg-orange-50 p-7 mt-10">
          <h2 className="font-bold text-xl text-gray-900 mb-3">Working with our Kerala team from outside India</h2>
          <p className="text-gray-700 mb-4">We deliver remotely from our Korani base. Tell us your market, customer languages, preferred review hours and billing currency; confirm local compliance and integrations in the project scope.</p>
          <ul className="flex flex-wrap gap-4 text-sm font-semibold text-orange-800">
            <li><Link href="/uae">Dubai &amp; UAE businesses →</Link></li>
            <li><Link href="/gcc">GCC businesses →</Link></li>
            <li><Link href="/uk">UK agencies &amp; businesses →</Link></li>
            <li><Link href="/au">Australian businesses →</Link></li>
          </ul>
        </section>
        <WorkStoriesBand slugs={["kerala-sellers","kpsc-master","care-n-cure-australia"]} heading="See how we solve real business problems" />
        <CtaBand heading="Start with your project requirements" whatsappText="Hello DPS, I would like a written project estimate. My business: __. What I need: __. Target date: __." />
      </div>
    </section>
  );
}
