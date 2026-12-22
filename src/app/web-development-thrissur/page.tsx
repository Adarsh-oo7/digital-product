import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { business, SITE_URL } from "@/lib/business";

export const metadata = pageMetadata({
  title: "Web, E-Commerce & Software Company Thrissur & Chalakudy",
  description:
    "Web design, e-commerce & software company in Thrissur & Chalakudy. Websites, Razorpay stores, jewellery & clinic CRM, and POS billing from ₹5,000.",
  path: "/web-development-thrissur",
  absoluteTitle: true,
  keywords: [
    "web development company in thrissur",
    "web development company in chalakudy",
    "ecommerce web development company in thrissur",
    "ecommerce website development thrissur",
    "best web design company in thrissur",
    "website development company in thrissur",
    "software development company in thrissur",
    "it company in thrissur",
    "best software company in thrissur",
    "jewellery website development thrissur",
  ],
});

export default function WebDevelopmentThrissurPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web & Software Development Company in Thrissur",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: business.legalName,
      url: SITE_URL,
      telephone: business.telephone,
      hasMap: business.mapsPlaceIdUrl,
    },
    areaServed: ["Thrissur", "Chalakudy", "Guruvayur", "Irinjalakuda", "Kunnamkulam", "Kodungallur", "Kerala"],
    description:
      "Custom websites, jewellery & retail e-commerce, clinic/hospital portals, and GST billing/CRM software for Thrissur businesses from ₹5,000.",
    offers: {
      "@type": "Offer",
      price: "5000",
      priceCurrency: "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does website or software development cost in Thrissur?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Published indicative budgets start at ₹5,000 for business websites; multi-page corporate sites and custom CRM, POS billing or e-commerce are quoted according to pages, integrations and workflows. Agree delivery, code ownership, licence exclusions, renewals and support in writing.",
        },
      },
      {
        "@type": "Question",
        name: "Do you build specialized websites and CRM for Thrissur jewellery, textiles, and clinics?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We can scope catalogue or e-commerce websites for jewellery and textiles, and appointment enquiry and follow-up systems for clinics. We confirm requirements, pricing, security and payment eligibility before building.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Website Development Kerala", item: `${SITE_URL}/website-development-kerala` },
      { "@type": "ListItem", position: 3, name: "Web Development Thrissur", item: `${SITE_URL}/web-development-thrissur` },
    ],
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-28 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-800 text-sm px-4 py-1.5 rounded-full mb-4 font-semibold">
            Thrissur · Swaraj Round, Guruvayur, Irinjalakuda &amp; Chalakudy
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Web &amp; Software Development Company in{" "}
            <span className="text-amber-600">Thrissur</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For businesses in Thrissur and nearby towns — <strong>jewellery showrooms, textile
            brands, hospitals, coaching centres, and NRI-funded enterprises</strong>. Work with our team in Korani on Next.js
            websites, custom CRM/ERP software and local SEO. Published website packages start at <strong>₹5,000</strong>.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="bg-amber-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-amber-700 transition shadow-lg"
            >
              Get Free Thrissur Estimate
            </Link>
            <a
              href="https://wa.me/919400355185?text=Hi%20Adarsh%2C%20I%20need%20a%20website%20or%20software%20in%20Thrissur"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 bg-white px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              WhatsApp a Developer
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { title: "Jewellery & Textile Stores", href: "/jewellery-website-kerala", desc: "Gold-rate display, WhatsApp catalogue enquiries & Razorpay e-commerce." },
            { title: "Hospitals & Clinics", href: "/clinic-website-development-kerala", desc: "Doctor schedules, appointment enquiries and accurate healthcare service pages." },
            { title: "POS & GST Billing Software", href: "/pos-billing-software-kerala", desc: "Multi-branch retail, supermarket & hotel billing with inventory." },
            { title: "Coaching & LMS Portals", href: "/lms-development-company-kerala", desc: "Mock tests, student admission CRM & video course platforms." },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-amber-300 transition block"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h2>
              <p className="text-sm text-gray-600 mb-3">{item.desc}</p>
              <span className="text-xs font-semibold text-amber-700">Explore Solution →</span>
            </Link>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 md:p-10 mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            E-Commerce &amp; Custom Software in Thrissur, Chalakudy, Irinjalakuda &amp; Guruvayur
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            Whether you need an <strong>e-commerce website in Thrissur</strong> for gold, textiles,
            or Ayurvedic products, or a <strong>web &amp; software development company in Chalakudy
            or Irinjalakuda</strong> for clinics, wholesalers, and NRI businesses, we deliver
            Next.js websites and scoped checkout integrations. Agree catalogue, payment-provider eligibility, launch milestones and developer support in writing before work starts.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/ecommerce-website-development-kerala" className="px-4 py-2 bg-white rounded-full border border-amber-200 text-amber-800 font-medium hover:bg-amber-100">
              E-Commerce Website Development →
            </Link>
            <Link href="/software-development" className="px-4 py-2 bg-white rounded-full border border-amber-200 text-amber-800 font-medium hover:bg-amber-100">
              Custom Software &amp; ERP Kerala →
            </Link>
            <Link href="/blog/ai-consulting-services-kerala-guide" className="px-4 py-2 bg-white rounded-full border border-amber-200 text-amber-800 font-medium hover:bg-amber-100">
              AI Consulting Guide for Kerala SMEs →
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

