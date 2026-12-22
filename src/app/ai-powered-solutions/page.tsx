import { pageMetadata } from "@/lib/seo";
import { business, SITE_URL } from "@/lib/business";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "AI Agency & Automation Consulting Kerala | Chatbots & RAG",
  description:
    "Trusted AI agency in Kerala (Trivandrum & Kochi). Custom AI consulting services, WhatsApp chatbots, workflow automation & RAG agents from ₹12,000.",
  path: "/ai-powered-solutions",
  absoluteTitle: true,
  keywords: [
    "ai agency near me",
    "ai consulting services kerala",
    "ai automation company in kerala",
    "ai agent development company in kochi",
    "ai agent development company in cochin",
    "ai website development company in kerala",
    "best ai automation agency in kerala",
    "ai automation agency near me",
    "best ai web developer in kerala",
    "AI chatbot development Kerala",
    "WhatsApp chatbot Kerala",
    "AI automation Trivandrum",
  ],
});

export default function AIPoweredSolutionsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "What AI solutions do you build for businesses in Kerala?", "acceptedAnswer": { "@type": "Answer", "text": "We build custom AI chatbots (for WhatsApp and websites), intelligent lead qualification systems, predictive analysis tools, and AI agents/RAG solutions configured for your business data." } },
      { "@type": "Question", "name": "How much does AI chatbot development cost in Kerala?", "acceptedAnswer": { "@type": "Answer", "text": "AI chatbot development starts at ₹12,000 for standard customer support and FAQs. More advanced integrations with databases or custom booking engines typically range from ₹30,000 to ₹1,00,000." } },
      { "@type": "Question", "name": "Can an AI chatbot integrate with my WhatsApp Business account?", "acceptedAnswer": { "@type": "Answer", "text": "We can scope AI chatbots with an eligible WhatsApp Business account. Confirm approved templates, tools, consent and human handoff; bookings require compatible availability and confirmation workflows." } },
      { "@type": "Question", "name": "How long does it take to deploy an AI system?", "acceptedAnswer": { "@type": "Answer", "text": "A delivery timeline depends on approved source material, integrations, account access and test requirements. We agree scope and acceptance milestones before the build." } }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Agency, AI Consulting & Workflow Automation in Kerala",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: business.legalName,
      url: SITE_URL,
      telephone: business.telephone,
      hasMap: business.mapsPlaceIdUrl,
    },
    areaServed: ["Thiruvananthapuram", "Kochi", "Cochin", "Kozhikode", "Thrissur", "Kerala", "India"],
    description:
      "AI consulting services, WhatsApp chatbots, RAG document agents, and business automation starting from ₹12,000.",
    offers: {
      "@type": "Offer",
      price: "12000",
      priceCurrency: "INR",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      { "@type": "ListItem", position: 3, name: "AI Consulting & Automation", item: `${SITE_URL}/ai-powered-solutions` },
    ],
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white py-32 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <span className="inline-block bg-indigo-600/20 text-indigo-400 text-sm px-4 py-1 rounded-full mb-4 font-semibold">
            Workflow automation, chatbots and AI agents
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            AI Consulting Services &amp;{" "}
            <span className="text-indigo-500">AI Automation Agency in Kerala</span>
          </h1>

          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Digital Product Solutions helps Kerala businesses automate repetitive work. We build <strong>WhatsApp and website chatbots</strong>, connect enquiries to CRMs, and build AI assistants that answer from approved business documents. Work directly with our team in Thiruvananthapuram, or plan your project with us remotely.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/contact" className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-800 hover:bg-indigo-50">
              Discuss Your Automation Project
            </Link>
            <Link
              href="/ai-chatbot-development-kerala"
              className="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition shadow-lg"
            >
              AI Chatbot Development
            </Link>

            <Link
              href="/whatsapp-automation-kerala"
              className="border border-gray-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
            >
              WhatsApp Automation Kerala
            </Link>
          </div>
        </div>

        {/* ILLUSTRATIVE WORKFLOW */}
        <section aria-labelledby="workflow-example" className="mb-20 rounded-3xl border border-indigo-500/30 bg-gray-900 p-6 md:p-10">
          <p className="mb-2 text-sm font-semibold text-indigo-300">Example workflow · not a client case study</p>
          <h2 id="workflow-example" className="mb-4 text-2xl font-bold md:text-3xl">
            Try a WhatsApp enquiry workflow
          </h2>
          <p className="mb-6 max-w-3xl text-gray-300">
            A hotel receives booking questions on WhatsApp after hours. Here’s what the assistant could handle, and when it should pass the conversation to a person.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { q: "“Do you have a room this weekend?”", a: "Ask for the dates and number of guests. Check availability only if the booking system is connected; otherwise, send the request to reservations without promising a room." },
              { q: "“What time is check-in?”", a: "Answer from the hotel’s approved guest information. If the answer isn’t available, flag it for staff instead of guessing." },
              { q: "“I need to change my booking.”", a: "Pass the request to the reservations team with a short summary so the guest doesn’t have to repeat the details. Staff confirm any change." },
            ].map(({ q, a }) => (
              <details key={q} className="rounded-xl border border-gray-700 bg-gray-950 p-4">
                <summary className="cursor-pointer font-semibold text-white">{q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-gray-300">
            For a useful first call, bring one task your team repeats, the tools you use today, and an example with personal details removed. We can scope what to automate first and what should stay with your team.
          </p>
          <Link href="/contact" className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">
            Discuss a workflow with us
          </Link>
        </section>

        {/* AI SERVICES */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">

          <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-lg hover:shadow-indigo-900/40 transition duration-500">
            <h3 className="text-2xl font-bold mb-6 text-indigo-400">
              AI Solutions We Build
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 font-bold">✔</span>
                AI Chatbots (WhatsApp & Website)
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 font-bold">✔</span>
                Smart Lead Qualification Systems
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 font-bold">✔</span>
                Predictive Analytics Tools
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 font-bold">✔</span>
                AI Content & Marketing Assistants
              </li>
              <li className="flex items-start gap-3">
                <span className="text-indigo-500 font-bold">✔</span>
                Custom AI Integrations & APIs
              </li>
            </ul>
          </div>

          <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 shadow-lg hover:shadow-indigo-900/40 transition duration-500">
            <h3 className="text-2xl font-bold mb-6 text-indigo-400">
              Why AI Matters
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-green-400 font-bold">✔</span>
                24/7 Intelligent Customer Support
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 font-bold">✔</span>
                Faster Decision Making
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 font-bold">✔</span>
                Higher Conversion Rates
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 font-bold">✔</span>
                Reduced Operational Costs
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 font-bold">✔</span>
                Competitive Market Advantage
              </li>
            </ul>
          </div>

        </div>

        {/* PROCESS */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-100">
            Our AI Implementation Process
          </h2>

          <div className="grid md:grid-cols-4 gap-6 text-center">
            {["Strategy", "Model Design", "Integration", "Launch & Optimization"].map((step, i) => (
              <div key={i} className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
                <div className="text-indigo-500 font-bold text-xl mb-4">
                  {`0${i + 1}`}
                </div>
                <h3 className="font-semibold text-gray-200">{step}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* INDUSTRIES WE SERVE */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-150">Industries We Build AI For in Kerala</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🏥", name: "Hospitals & Clinics", desc: "Appointment booking bots, patient query automation", link: "/website-development-for-hospitals-clinics-kerala" },
              { icon: "🏨", name: "Hotels & Resorts", desc: "Room booking automation, guest services AI", link: "/website-development-for-hotels-resorts-kerala" },
              { icon: "🍽️", name: "Restaurants", desc: "Order taking, table booking, WhatsApp menus", link: "/restaurant-website-online-ordering-kerala" },
              { icon: "🛒", name: "Retail & E-commerce", desc: "Product queries, order tracking, customer support", link: "/ecommerce-website-development-kerala" },
              { icon: "🏗️", name: "Builders & Real Estate", desc: "Lead qualification, site visit scheduling", link: "/real-estate-builder-website-development-kerala" },
              { icon: "🏫", name: "Schools & Education", desc: "Admission queries, fee reminders, parent updates", link: "/school-education-management-software-kerala" },
            ].map((ind, i) => (
              <Link key={i} href={ind.link} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-indigo-500 transition group">
                <div className="text-3xl mb-3">{ind.icon}</div>
                <h3 className="font-bold text-white mb-2 group-hover:text-indigo-400">{ind.name}</h3>
                <p className="text-gray-400 text-sm">{ind.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* DEEP DIVE LINKS */}
        <div className="mb-20 grid md:grid-cols-2 gap-6">
          <Link href="/ai-chatbot-development-kerala" className="bg-indigo-600/20 border border-indigo-500/40 p-8 rounded-2xl hover:bg-indigo-600/30 transition group">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold text-indigo-300 mb-2 group-hover:text-indigo-200">AI Chatbot Development Kerala</h3>
            <p className="text-gray-400 text-sm">Dedicated AI chatbot solutions for Kerala businesses — hospital appointment bots, retail support bots, WhatsApp chatbots.</p>
            <span className="inline-block mt-4 text-indigo-400 text-sm font-medium">Learn more →</span>
          </Link>
          <Link href="/whatsapp-automation-kerala" className="bg-green-600/20 border border-green-500/40 p-8 rounded-2xl hover:bg-green-600/30 transition group">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-green-300 mb-2 group-hover:text-green-200">WhatsApp Automation Kerala</h3>
            <p className="text-gray-400 text-sm">Automate your WhatsApp business replies, order confirmations, appointment reminders and lead follow-ups.</p>
            <span className="inline-block mt-4 text-green-400 text-sm font-medium">Learn more →</span>
          </Link>
        </div>

        {/* RELATED SPECIALISED SERVICES */}
        <div className="mb-20 bg-gray-900/50 border border-gray-800 rounded-3xl p-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-100">Explore Specialised AI & Automation Services</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/ai-automation-for-businesses-kerala" className="flex items-center gap-3 p-4 bg-black rounded-xl border border-gray-800 hover:border-indigo-500 transition group">
              <span className="text-indigo-500 font-bold text-lg">⚡</span>
              <div>
                <div className="font-semibold text-white group-hover:text-indigo-400">AI Business Automation</div>
                <div className="text-sm text-gray-400">AI document parsing & smart workflows</div>
              </div>
            </Link>
            <Link href="/ai-agent-rag-development-india" className="flex items-center gap-3 p-4 bg-black rounded-xl border border-gray-800 hover:border-indigo-500 transition group">
              <span className="text-indigo-500 font-bold text-lg">🧠</span>
              <div>
                <div className="font-semibold text-white group-hover:text-indigo-400">AI Agent & RAG India</div>
                <div className="text-sm text-gray-400">Custom LLM database agents</div>
              </div>
            </Link>
          </div>
        </div>

        {/* FAQ SECTION */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-100">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              { q: "What AI solutions do you build for businesses in Kerala?", a: "We build custom AI chatbots (for WhatsApp and websites), intelligent lead qualification systems, predictive analysis tools, and AI agents/RAG solutions configured for your business data." },
              { q: "How much does AI chatbot development cost in Kerala?", a: "AI chatbot development starts at ₹12,000 for standard customer support and FAQs. More advanced integrations with databases or custom booking engines typically range from ₹30,000 to ₹1,00,000." },
              { q: "Can an AI chatbot integrate with my WhatsApp Business account?", a: "We can scope AI chatbots with an eligible WhatsApp Business account. Confirm approved templates, tools, consent and human handoff; bookings require compatible availability and confirmation workflows." },
              { q: "How long does it take to deploy an AI system?", a: "A delivery timeline depends on approved source material, integrations, account access and test requirements. We agree scope and acceptance milestones before the build." }
            ].map((item, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl shadow-sm p-6">
                <h3 className="font-semibold text-white mb-2">{item.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI CONSULTING & COCHIN / KERALA USE CASES */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-10 mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            AI Consulting Services &amp; AI Agent Development Across Kerala &amp; Kochi
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            Our <strong>AI consulting services in Kerala</strong> help business owners in Trivandrum,
            Kochi (Infopark/Ernakulam), Thrissur, and Kozhikode automate repetitive WhatsApp sales,
            appointment booking, and internal PDF/database lookups — without enterprise overhead.
            Read our{" "}
            <Link href="/blog/ai-consulting-services-kerala-guide" className="text-indigo-400 underline">
              2026 Kerala AI Consulting &amp; Cost Guide
            </Link>{" "}
            or explore our{" "}
            <Link href="/ai-chatbot-development-kerala" className="text-indigo-400 underline">
              AI Chatbot Development
            </Link>{" "}
            and{" "}
            <Link href="/seo-services" className="text-indigo-400 underline">
              AI SEO (GEO) Services
            </Link>.
          </p>
        </div>

        {/* CTA */}
        <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 p-14 rounded-3xl text-center overflow-hidden">

          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>

          <h2 className="text-4xl font-bold mb-4">
            Starting at ₹12,000
          </h2>

          <p className="mb-8 text-indigo-100 text-lg">
            Tell us which task takes up your team's time, which tools you use today, and what you want to automate. We’ll help you decide whether a chatbot, a workflow integration, or a simpler fix makes sense.
          </p>

          <Link
            href="/contact"
            className="
    inline-flex items-center justify-center text-center
    
    w-full sm:w-auto
    
    px-6 sm:px-8 lg:px-10
    py-3 sm:py-3.5 lg:py-4
    
    text-sm sm:text-base lg:text-lg
    
    font-semibold rounded-full
    
    bg-white text-blue-600
    
    shadow-md hover:shadow-lg
    hover:bg-gray-100
    
    transition-all duration-300
  "          >
            Get AI Consultation
          </Link>
        </div>

      </div>
    </section>
  );
}