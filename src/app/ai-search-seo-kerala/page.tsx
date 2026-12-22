import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL, business } from "@/lib/business";

const path = "/ai-search-seo-kerala";
export const metadata = pageMetadata({
  title: "AI SEO Services Kerala | AEO & GEO Visibility Audit | DPS",
  description: "Audit AI search visibility, crawl eligibility, reliable brand evidence and organic CTR. Kerala SEO specialists for local businesses and overseas agency partners.",
  path,
  absoluteTitle: true,
});

const contact = "/contact?service=seo#enquiry";
const whatsapp = "https://wa.me/" + business.whatsapp + "?text=" + encodeURIComponent("Hi Adarsh, I want to discuss an AI search visibility audit. My website and target market are: ");
const deliverables = [
  ["Search eligibility", "Check priority URLs, robots directives, canonicals, indexing and snippet eligibility. Find out why pages are blocked before changing them.", "URL-level issue register with evidence and a retest."],
  ["Reliable business evidence", "Compare the website, public business profiles and relevant independent listings. Resolve conflicting services, qualifications, contact details and locations with your approval.", "Verified fact sheet with correction priorities."],
  ["Customer questions", "Use search queries and genuine buyer questions to identify missing answers. Improve the existing matching page before deciding to create a new one.", "Prioritized page and query map with sources."],
  ["Visibility baseline", "Where reports are available, record Search Console generative AI impressions/clicks, Bing AI citations and regular organic performance. Sample answer results with date, language and market.", "Scoped observations, not an AI ranking score."],
  ["Implementation and retest", "Agree technical edits, useful headings, original project proof and appropriate structured data. Retest affected URLs and enquiry paths after release.", "Change log, acceptance tests and reporting plan."],
];
const evidence = [
  { title: "KPSC Master · Kerala", image: "/img/case-study-previews/kpsc-master-500.webp", href: "/work/kpsc-master", caption: "Our own exam-preparation platform uses separate syllabus and practice journeys, including source-attributed exam updates. It illustrates the value of useful, accurate content." },
  { title: "Care N Cure · Perth, Australia", image: "/img/case-study-previews/care-n-cure-perth-760.webp", href: "/work/care-n-cure-australia", caption: "We built the service and location architecture for a home-nursing provider, showing how accurate coverage and clear contact paths help visitors find the right service." },
];
const faqs = [
  ["How is AI SEO different from normal SEO?", "Answer engine optimization (AEO) and generative engine optimization (GEO) focus on discoverability in AI-assisted search. Google's generative features use its core Search systems, so eligibility, useful original content and technical SEO remain essential."],
  ["Do I need special AI schema or llms.txt for Google AI Overviews?", "No. Google's official guidance says special markup and llms.txt are not required for its generative Search features. We use accurate structured data where it fits the visible content and check ordinary Search eligibility first."],
  ["Can you guarantee that an AI tool mentions my company?", "No. Search and answer engines select their own results and citations. We can improve content quality, accessibility and consistency, then monitor changes with the data available."],
  ["Do you offer a fixed price for AI search audits?", "Share your site, target market, priority services and whether you want an audit only or implementation. We quote the scope in writing. Existing SEO package rates do not imply every AI visibility task is included."],
  ["Do you work with Malayalam-speaking owners overseas or UK agencies?", "Yes. Our team in Korani, Thiruvananthapuram, can discuss local and overseas projects remotely in Malayalam or English. For agencies we agree attribution, access, confidentiality and handover before starting. We do not claim a local overseas office."],
];

export default function AiSearchSeoKerala() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": SITE_URL + path + "#service",
        name: "AI search visibility audit and SEO services",
        serviceType: "Search engine optimization and AI search visibility audit",
        provider: { "@id": SITE_URL + "/#organization" },
        url: SITE_URL + path, areaServed: { "@type": "State", name: "Kerala" },
        description: "SEO audit, AI search eligibility review, business information consistency, source-based page improvement and visibility reporting for scoped projects.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: "SEO Services", item: SITE_URL + "/seo-services" },
          { "@type": "ListItem", position: 3, name: "AI Search SEO Kerala", item: SITE_URL + path },
        ],
      },
    ],
  };
  return (
    <main className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 px-4 py-24 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-gray-600"><Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span><Link href="/seo-services" className="hover:underline">SEO Services</Link><span aria-hidden="true">/</span><span>AI Search SEO Kerala</span></nav>
        <section className="mb-12 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-10 md:grid md:grid-cols-[1.4fr_1fr] md:gap-10">
          <div>
            <p className="mb-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-800">Kerala-based engineering team · AI search visibility</p>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-gray-900 sm:text-5xl">AI SEO services in Kerala: <span className="text-blue-700">an evidence-led visibility audit</span></h1>
            <p className="mb-5 text-lg leading-relaxed text-gray-700">Customers compare services in regular search and AI-assisted answers. We help clarify your real services, fix technical discovery problems and make useful answers easier to find. Start with an audit, not a promise of rankings or citations.</p>
            <div className="flex flex-wrap gap-3"><Link href={contact} className="inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold !text-white hover:bg-blue-800">Request an AI search audit estimate</Link><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-blue-200 bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-100">Send a website brief on WhatsApp</a></div>
          </div>
          <aside className="mt-7 rounded-2xl border border-blue-100 bg-white p-5 md:mt-0">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Choose the right kind of SEO</h2>
            <ul className="space-y-4 text-gray-700"><li><strong>AI search visibility:</strong> buyers need clear answers, source evidence and current service information.</li><li><strong>Local search:</strong> customers need a nearby provider with accurate contact details. See <Link href="/local-seo-kerala" className="font-semibold text-blue-700 underline">Google Maps and local SEO</Link>.</li><li><strong>Broader organic search:</strong> improve technical, local or e-commerce performance with <Link href="/seo-services" className="font-semibold text-blue-700 underline">our main SEO service</Link>.</li></ul>
          </aside>
        </section>
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">What an AI visibility audit actually includes</h2>
          <p className="mb-6 max-w-3xl text-gray-700">We begin with the services that matter most to your customers and confirm which deliverables belong in the proposal.</p>
          <div className="grid gap-4 md:grid-cols-2">{deliverables.map(([name, description, output], index) => (
            <article key={name} className="rounded-2xl border border-gray-200 bg-white p-5"><p className="mb-2 text-sm font-semibold text-blue-700">{String(index + 1).padStart(2, "0")}</p><h3 className="mb-2 text-xl font-semibold text-gray-900">{name}</h3><p className="mb-3 leading-relaxed text-gray-700">{description}</p><p className="rounded-lg bg-gray-50 p-3 text-sm font-medium text-gray-800"><strong>Output:</strong> {output}</p></article>
          ))}</div>
        </section>
        <section className="mb-12 rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">Example: improve a clinic website without inventing a ranking</h2>
          <p className="mb-5 text-gray-700">Illustrative audit, not a client result. A clinic may appear for broad healthcare queries but lose enquiries because its appointment policy is unclear.</p>
          <ol className="grid gap-3 md:grid-cols-3">
            <li className="rounded-xl bg-gray-50 p-4"><strong className="mb-2 block">01 · Identify the question</strong><span className="text-gray-700">Can I book a visit in my area? Check real searches and the relevant service page.</span></li>
            <li className="rounded-xl bg-gray-50 p-4"><strong className="mb-2 block">02 · Verify the answer</strong><span className="text-gray-700">Confirm service area, actual hours and appointment process with the clinic; remove unsupported claims and link the correct enquiry path.</span></li>
            <li className="rounded-xl bg-gray-50 p-4"><strong className="mb-2 block">03 · Check results</strong><span className="text-gray-700">Inspect the updated URL and compare verified organic data; report whether people enquire, not only whether a link got clicked.</span></li>
          </ol>
          <p className="mt-5 text-sm text-gray-600">Clinical advice and patient details remain with qualified staff. SEO does not establish care eligibility, credentials or treatment outcomes.</p>
        </section>
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">See the foundation in real projects</h2>
          <p className="mb-6 max-w-3xl text-gray-700">These actual project stories show useful content architecture and enquiry paths, not proof of an AI citation or a promised search position.</p>
          <div className="grid gap-5 sm:grid-cols-2">{evidence.map(item => (
            <Link key={item.title} href={item.href} className="block overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-blue-400"><div className="relative aspect-video bg-gray-100"><Image src={item.image} alt="" fill sizes="(max-width: 640px) 90vw, 50vw" className="object-contain"/></div><div className="p-5"><h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3><p className="mb-3 text-gray-700">{item.caption}</p><span className="font-semibold text-blue-700 underline">View real project</span></div></Link>
          ))}</div>
        </section>
        <section className="mb-12 rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">How do we measure progress?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white p-4"><h3 className="font-bold">Organic impressions and CTR</h3><p className="mt-2 text-sm text-gray-700">Compare actual visibility and clicks for priority queries and pages in Search Console.</p></div>
            <div className="rounded-xl bg-white p-4"><h3 className="font-bold">Google generative AI</h3><p className="mt-2 text-sm text-gray-700">Use the dedicated performance report where available; do not count unavailable data as zero.</p></div>
            <div className="rounded-xl bg-white p-4"><h3 className="font-bold">Bing AI citations</h3><p className="mt-2 text-sm text-gray-700">Where eligible, measure cited pages and topic trends separately from rankings and visits.</p></div>
            <div className="rounded-xl bg-white p-4"><h3 className="font-bold">Business enquiries</h3><p className="mt-2 text-sm text-gray-700">Separate accepted forms and actual enquiries from phone and WhatsApp button events.</p></div>
          </div>
          <p className="mt-5 text-sm text-gray-700">Reports are dated with comparable periods, properties and markets. AI answers change by query, context and product; a sampled mention is not a guaranteed ongoing position.</p>
          <p className="mt-4 text-sm text-gray-700">Platform guidance: <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="font-semibold text-blue-800 underline">Google&apos;s generative AI Search guidance</a> and <a href="https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/" className="font-semibold text-blue-800 underline">Bing AI Performance reporting</a>.</p>
        </section>
        <section className="mb-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6"><h2 className="mb-3 text-xl font-bold">For local businesses in Kerala</h2><p className="mb-4 text-gray-700">Bring your website and the services you want people to find. We can discuss the brief in Malayalam or English from our office in Korani, Thiruvananthapuram.</p><p lang="ml" className="mb-4 text-gray-700">നിങ്ങളുടെ വെബ്സൈറ്റും പ്രധാന സേവനങ്ങളും അയയ്ക്കൂ. മലയാളത്തിൽ ആവശ്യങ്ങൾ സംസാരിച്ച് ഓഡിറ്റിന്റെ പരിധി തീരുമാനിക്കാം.</p><Link href={contact} className="font-semibold text-blue-700 underline">Discuss the audit scope</Link></div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6"><h2 className="mb-3 text-xl font-bold">For overseas owners and agency partners</h2><p className="mb-4 text-gray-700">Our Kerala team supports remote briefs for <Link href="/uae" className="font-semibold text-blue-700 underline">UAE businesses</Link>, <Link href="/uk" className="font-semibold text-blue-700 underline">UK agencies</Link> and <Link href="/au" className="font-semibold text-blue-700 underline">Australian businesses</Link>. Agree reporting geography, repository access and client approval rules before work.</p><Link href={"/contact?service=seo&market=uk&audience=agency#enquiry"} className="font-semibold text-blue-700 underline">Request a UK agency audit estimate</Link></div>
        </section>
        <section className="mb-12"><h2 className="mb-5 text-2xl font-bold">Questions about AI SEO and AEO/GEO</h2><div className="space-y-3">{faqs.map(([question, answer]) => <article key={question} className="rounded-xl border border-gray-200 bg-white p-5"><h3 className="mb-2 font-semibold">{question}</h3><p className="leading-relaxed text-gray-700">{answer}</p></article>)}</div><p className="mt-5"><Link href="/blog/ai-seo-vs-traditional-seo-kerala" className="font-semibold text-blue-700 underline">Read our guide to traditional SEO and AI search</Link></p></section>
        <section className="rounded-3xl bg-blue-800 p-6 text-center sm:p-10"><h2 className="mb-4 text-2xl font-bold !text-white sm:text-3xl">Send a brief before you commit to an audit</h2><p className="mx-auto mb-5 max-w-2xl text-blue-50">Share your website, target market, most important services and the customer questions you want to answer. We will define the audit deliverables, access and estimate before work begins.</p><Link href={contact} className="inline-flex rounded-lg bg-white px-5 py-3 font-bold text-blue-800 hover:bg-blue-100">Request a scoped quote</Link></section>
      </div>
    </main>
  );
}
