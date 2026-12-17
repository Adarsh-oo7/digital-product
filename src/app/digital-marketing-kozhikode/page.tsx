import { pageMetadata } from "@/lib/seo";
import { business, SITE_URL } from "@/lib/business";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Digital Marketing & AI SEO Agency Kozhikode (Calicut)",
  description:
    "Best AI digital marketing agency & AI SEO company in Kozhikode (Calicut). Local SEO, Google Ads, WhatsApp automation & Next.js sites from ₹3,000/mo.",
  path: "/digital-marketing-kozhikode",
  absoluteTitle: true,
  keywords: [
    "digital marketing kozhikode",
    "ai seo expert calicut",
    "ai seo company calicut",
    "ai digital marketing agency in calicut",
    "ai seo agency in kozhikode",
    "digital marketing agency kozhikode",
    "seo company in calicut",
    "google ads calicut",
    "online marketing kozhikode kerala",
  ],
});

export default function DigitalMarketingKozhikodePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital Marketing & AI SEO Agency in Kozhikode (Calicut)",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: business.legalName,
      url: SITE_URL,
      telephone: business.telephone,
      hasMap: business.mapsPlaceIdUrl,
    },
    areaServed: ["Kozhikode", "Calicut", "Vatakara", "Koyilandy", "Feroke", "Thamarassery", "Kerala"],
    description:
      "AI SEO, Google Maps 3-Pack ranking, Google Ads, social media marketing & Next.js websites for Kozhikode (Calicut) businesses starting at ₹3,000/month.",
    offers: {
      "@type": "Offer",
      price: "3000",
      priceCurrency: "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does digital marketing or AI SEO cost in Kozhikode (Calicut)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our digital marketing plans in Kozhikode (Calicut) start at ₹3,000/month for social media management, ₹5,000/month for Technical & AI SEO (Google Maps + ChatGPT/AI Overviews), and ₹10,000/month for Google Search Ads & WhatsApp lead automation.",
        },
      },
      {
        "@type": "Question",
        name: "Do you serve healthcare, jewellery, education & D2C brands in Calicut & Vatakara?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. We build high-converting Next.js websites, Local Maps funnels, and WhatsApp Cloud API bots for clinics, restaurants, real estate builders, retailers, and exporters across Kozhikode (Calicut), Vatakara, Feroke, and Koyilandy.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "SEO Services Kerala", item: `${SITE_URL}/seo-services` },
      { "@type": "ListItem", position: 3, name: "Digital Marketing Kozhikode", item: `${SITE_URL}/digital-marketing-kozhikode` },
    ],
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full mb-4 font-medium">
            Digital Marketing &amp; AI SEO Company — Kozhikode (Calicut), Kerala
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Best <span className="text-blue-600">AI SEO &amp; Digital Marketing</span> Agency in Kozhikode (Calicut)
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Work with a data-driven <strong>AI SEO company &amp; digital marketing agency in Calicut</strong>.
            From Google Maps 3-Pack optimization and AI search visibility to Google Ads,
            Next.js websites, and WhatsApp automation — serving Kozhikode, Vatakara, Feroke &amp; Koyilandy
            from <strong>₹3,000/month</strong>.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg">
              Get Free Calicut SEO Audit
            </Link>
            <a href="https://wa.me/919400355185?text=Hi%20Adarsh%2C%20I%20need%20help%20with%20Digital%20Marketing%20in%20Kozhikode%20(Calicut)" target="_blank" rel="noopener noreferrer" className="border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
              WhatsApp SEO Strategist
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">AI SEO &amp; Marketing Services in Calicut</h2>
            <ul className="space-y-4 text-gray-600">
              {[
                "AI SEO & Generative Engine Optimization (Rank on Google & ChatGPT)",
                "Google Business Profile & Maps 3-Pack Ranking for Calicut",
                "High-Speed Next.js Website & E-Commerce Development",
                "Google Search Ads & Meta (Instagram/Facebook) Lead Campaigns",
                "24/7 WhatsApp Business API & AI Chatbot Automation",
                "Healthcare, Hospitality, Real Estate & Retail Growth Funnels",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">&#10004;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Why Kozhikode Businesses Choose Us</h2>
            <ul className="space-y-4 text-gray-600">
              {[
                "Verified 189,800+ Google Search Console impressions across active clients",
                "Direct WhatsApp communication with Adarsh B S & senior engineers",
                "Transparent published pricing from ₹3,000/month — zero agency lock-in",
                "Fast 7-day execution with weekly GSC impression & click tracking",
                "100% ownership of your ad accounts, website code, and analytics",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">&#10004;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          {faqSchema.mainEntity.map((f) => (
            <div key={f.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">{f.name}</h3>
              <p className="text-gray-600 text-sm">{f.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>

        <div className="mb-16 bg-blue-50 border border-blue-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Explore Related Kerala Hubs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { city: "Best SEO & AI SEO Kerala", href: "/seo-services" },
              { city: "Kochi SEO & Digital Marketing", href: "/digital-marketing-kochi" },
              { city: "Malappuram & Kottakkal", href: "/web-development-malappuram" },
              { city: "Trivandrum Digital Marketing", href: "/digital-marketing-trivandrum" },
            ].map((c, i) => (
              <Link key={i} href={c.href} className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-200 hover:border-blue-400 transition text-sm font-medium text-gray-700 hover:text-blue-600">
                <span>📍</span>{c.city}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative bg-blue-600 text-white p-14 rounded-3xl text-center overflow-hidden">
          <h2 className="text-4xl font-bold mb-4">Starting at &#8377;3,000/month</h2>
          <p className="mb-8 text-blue-100 text-lg">
            Serving Kozhikode (Calicut), Vatakara &amp; All of Kerala &middot; Direct Strategist Support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-full bg-white text-blue-600 shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300">
              Get Free Consultation
            </Link>
            <a href="tel:+919400355185" className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-full bg-blue-500 text-white border border-white/30 hover:bg-blue-400 transition-all duration-300">
              Call +91 94003 55185
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
