import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { business, SITE_URL } from "@/lib/business";

export const metadata = pageMetadata({
  title: "Digital Marketing Agency Kochi | Local SEO & Google Ads",
  description:
    "Local SEO, Google Ads and WhatsApp lead automation for Kochi and Ernakulam businesses. Work directly with our Kerala team. Request a scoped marketing audit.",
  path: "/digital-marketing-kochi",
  absoluteTitle: true,
  keywords: [
    "seo cochin",
    "seo company cochin",
    "digital marketing agency in kochi",
    "digital marketing company in kochi",
    "seo company in kochi",
    "google ads agency kochi",
    "social media marketing agency in kochi",
    "digital marketing agency in kochi aluva",
    "online marketing agency in kochi",
    "ai seo agency in kochi",
  ],
});

export default function DigitalMarketingKochiPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Digital Marketing, Local SEO and Google Ads for Kochi Businesses",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: business.legalName,
      url: SITE_URL,
      telephone: business.telephone,
      hasMap: business.mapsPlaceIdUrl,
    },
    areaServed: ["Kochi", "Cochin", "Ernakulam", "Aluva", "Kakkanad", "Edappally", "Vyttila", "Kerala"],
    description:
      "Google Ads, Local Maps SEO, AI SEO (GEO), social media marketing, and WhatsApp lead automation for Kochi businesses from ₹3,000/mo.",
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
        name: "How much do digital marketing services cost in Kochi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Published starting rates are ₹3,000/month for social media and local presence, ₹5,000/month for technical and local SEO, and ₹10,000/month for managed advertising and lead workflows. Confirm deliverables, advertising spend, platform fees and the monthly estimate in writing.",
        },
      },
      {
        "@type": "Question",
        name: "Can you improve my Kochi business visibility in Google Maps and AI search?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We review service information, your Google Business Profile, relevant citations, page relevance and structured data. Search and Maps positions depend on multiple factors; placement in Google Maps or AI answers is not guaranteed.",
        },
      },
      {
        "@type": "Question",
        name: "Do you handle Google Ads and WhatsApp lead automation for Kochi clinics and real estate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We can scope landing pages, ad campaigns and approved WhatsApp workflows. For clinics, the workflow should avoid unnecessary sensitive patient information and pass clinical questions to qualified staff.",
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
      { "@type": "ListItem", position: 3, name: "Digital Marketing Kochi", item: `${SITE_URL}/digital-marketing-kochi` },
    ],
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-28 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-sm px-4 py-1.5 rounded-full mb-4 font-semibold">
            Serving Kochi &amp; Ernakulam from our Korani office
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Digital Marketing,{" "}
            <span className="text-emerald-600">SEO &amp; Google Ads for Kochi Businesses</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get found by customers looking for your services in Kochi, Kakkanad, Edappally, Aluva and Vyttila. Our Kerala team combines{" "}
            <strong>technical SEO, Google Business Profile support, Search Ads and WhatsApp lead workflows</strong> where they fit your business. Published plans start at <strong>₹3,000/month</strong>; we agree the scope and separate advertising spend before work starts.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="bg-emerald-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-emerald-700 transition shadow-lg"
            >
              Request Free Kochi SEO Audit
            </Link>
            <a
              href="https://wa.me/919400355185?text=Hi%20Adarsh%2C%20I%20want%20digital%20marketing%20%26%20SEO%20for%20my%20Kochi%20business"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 bg-white px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              WhatsApp SEO Strategist
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              title: "Technical SEO & Google Maps",
              price: "From ₹5,000 / month",
              desc: "Review service pages, Google Business Profile, site performance and relevant business citations. Improve discoverability without promising rankings or AI placements.",
            },
            {
              title: "Google Ads & Meta Lead Gen",
              price: "From ₹10,000 / month",
              desc: "Plan campaign intent, landing pages and lead tracking. Separate advertisement spend from management fees, and distinguish button clicks from actual enquiries.",
            },
            {
              title: "WhatsApp Automation & CRM",
              price: "From ₹10,000 one-time",
              desc: "Scope approved WhatsApp replies, brochure requests and appointment handoffs. Connect booking systems only when eligible access and required approvals are available.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
              <div className="text-sm font-bold text-emerald-600 mb-2">{item.price}</div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 md:p-10 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Digital marketing workflows for Kochi businesses
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            We scope search and advertising workflows for <strong>dental &amp; fertility clinics
            in Panampilly Nagar</strong>, <strong>builders &amp; interior designers in Kakkanad &amp;
            Vyttila</strong>, <strong>hotels &amp; resorts in Fort Kochi</strong>, and{" "}
            <strong>B2B exporters &amp; retail brands in Aluva &amp; Edappally</strong>.
          </p>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            See how our team built dedicated service pages and enquiry routes for <Link href="/work" className="font-medium underline">our Care N Cure case study in the project portfolio</Link>. It is an overseas healthcare website project, not a Kochi ranking guarantee.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/web-development-kochi" className="px-4 py-2 bg-white rounded-full border border-emerald-200 text-emerald-700 font-medium hover:bg-emerald-100">
              Web Development Company in Kochi →
            </Link>
            <Link href="/seo-services" className="px-4 py-2 bg-white rounded-full border border-emerald-200 text-emerald-700 font-medium hover:bg-emerald-100">
              Technical and local SEO services →
            </Link>
            <Link href="/google-ads-management-kerala" className="px-4 py-2 bg-white rounded-full border border-emerald-200 text-emerald-700 font-medium hover:bg-emerald-100">
              Google Ads Management Kerala →
            </Link>
            <Link href="/local-seo-kerala" className="px-4 py-2 bg-white rounded-full border border-emerald-200 text-emerald-700 font-medium hover:bg-emerald-100">
              Local Maps SEO Kerala →
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          {faqSchema.mainEntity.map((f) => (
            <div key={f.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">{f.name}</h3>
              <p className="text-gray-600 text-sm">{f.acceptedAnswer.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

