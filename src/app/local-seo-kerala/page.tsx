import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Local SEO Services in Kerala | Google Maps & GBP | DPS",
  description:
    "Improve how Kerala customers find you on Google Maps. Get a Business Profile audit, directory checks, review guidance and local enquiry reporting.",
  path: "/local-seo-kerala",
  absoluteTitle: true,
  keywords: [
    "local SEO Kerala",
    "google ranking services kochi",
    "google ranking services kerala",
    "Google My Business Kerala",
    "local SEO Trivandrum",
    "local business SEO Kochi",
    "map pack ranking Kerala",
    "near me SEO Kerala",
    "affordable seo packages kerala",
  ],
});

export default function LocalSEOKerala() {
  const faqs = [
    { q: "What does local SEO cover?", a: "We check your Google Business Profile, local service pages and key directory listings for accurate business information. This is different from a full technical audit of your website." },
    { q: "What do you need to review my Google Business Profile?", a: "Start by sharing the public Maps link, your website and the places you actually serve. If we agree on changes, you retain profile ownership and grant the access needed. Verification can require the business owner to act." },
    { q: "Can you promise a place in the Google Maps results?", a: "No. Visibility depends on factors such as relevance, distance and prominence. We report what we changed and compare profile interactions over time, without calling every tap a lead." },
    { q: "How much does local SEO cost in Kerala?", a: "Retainers start at ₹5,000 per month. The number of locations, access, listing corrections and reporting scope affect the quote." },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.digitalproductsolutions.in/" },
          { "@type": "ListItem", position: 2, name: "Local SEO Kerala", item: "https://www.digitalproductsolutions.in/local-seo-kerala" },
        ],
      }) }} />
      <div className="max-w-6xl mx-auto">

        {/* HERO */}
        <div className="text-center mb-20">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm px-4 py-1 rounded-full mb-4 font-semibold">
            Maps and Business Profile · Kerala
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Local SEO Services in <span className="text-emerald-600">Kerala</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For shops, clinics and service-area businesses in Kerala. We check your Google Business Profile, location information and enquiry options so nearby customers can find accurate details and contact you. Retainers start at ₹5,000/month.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/contact?service=seo#enquiry" className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition shadow-lg">
              Request a Google Maps Audit
            </Link>
            <Link href="/seo-services" className="border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
              View All SEO Services
            </Link>
          </div>
        </div>

        {/* WHAT WE DO */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">What&apos;s Included in Local SEO</h2>
            <ul className="space-y-4 text-gray-600">
              {[
                "Eligibility, ownership, categories, services, opening hours, photos and verification support",
                "Check business name, address and phone across key directories",
                "Fix inconsistent or duplicate directory listings where access allows",
                "A plan for requesting honest reviews and responding to them",
                "Local Keyword Research & On-Page Optimization",
                "Location Page Creation & Optimization",
                "Weekly GBP Posts & Photo Updates",
                "Monthly reporting: profile call-button taps, website visits and direction requests shown separately from confirmed leads",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-emerald-600 font-bold">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Kerala Cities We Serve</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { city: "Trivandrum", link: "/digital-marketing-trivandrum" },
                { city: "Kochi / Ernakulam", link: "/seo-services" },
                { city: "Kollam", link: "/digital-marketing-kollam" },
                { city: "Kozhikode", link: "/digital-marketing-kozhikode" },
                { city: "Kannur", link: "/seo-services-kannur" },
                { city: "Kottayam", link: "/web-development-kottayam" },
                { city: "Palakkad", link: "/web-development-palakkad" },
                { city: "Thrissur", link: "/contact" },
              ].map((c, i) => (
                <Link key={i} href={c.link} className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl border border-emerald-100 hover:border-emerald-400 transition text-sm font-medium text-gray-700 hover:text-emerald-700">
                  <span>📍</span> {c.city}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* WHY LOCAL SEO */}
        <div className="mb-20 bg-emerald-50 border border-emerald-100 rounded-3xl p-10">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">What We Check, Fix and Measure</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { stat: "₹5,000", label: "Monthly SEO start", desc: "Published retainer on this site. The estimate still depends on scope." },
              { stat: "GBP", label: "Google Business Profile", desc: "Categories, hours, photos and a Maps link that matches the website." },
              { stat: "Korani", label: "Trivandrum office", desc: "Scoped from Thiruvananthapuram district and delivered across Kerala." },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-emerald-100">
                <div className="text-4xl font-bold text-emerald-600 mb-2">{s.stat}</div>
                <div className="font-semibold text-gray-800 mb-2">{s.label}</div>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-20 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-12">
          <h2 className="mb-3 text-3xl font-bold text-gray-900">Example: Give Visitors the Information They Need</h2>
          <p className="mb-4 text-gray-600">For Mangrove Moments in Kerala, we built pages that let guests check activities and pricing and contact the venue directly. That illustrates how a website can support local discovery; it is not a claim about Google Maps rankings.</p>
          <Link href="/work/mangrove-moments" className="font-semibold text-emerald-700 underline underline-offset-4">Read the Mangrove Moments case study</Link>
        </section>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {faqs.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="relative bg-emerald-600 text-white p-14 rounded-3xl text-center overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-400 rounded-full opacity-20"></div>
          <h2 className="text-4xl font-bold mb-4">Starting at ₹5,000 / Month</h2>
          <p className="mb-8 text-emerald-100 text-lg">
            Share your Maps link and website. We can check for wrong hours, duplicate listings, missing service areas or a phone number that no longer reaches your team.
          </p>
          <Link href="/contact?service=seo#enquiry" className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-full bg-white text-emerald-600 shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300">
            Request a Google Maps Audit
          </Link>
        </div>

      </div>
    </section>
  );
}
