import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { business, SITE_URL } from "@/lib/business";
import WorkStoriesBand from "@/components/seo/WorkStoriesBand";

export const metadata = pageMetadata({
  title: "Web & E-commerce Development Thrissur, Chalakudy | DPS",
  description:
    "Need a website or online store in Chalakudy or Thrissur? Kerala developers scope catalogue, checkout, billing and handover. See real work and request a quote.",
  path: "/web-development-thrissur",
  absoluteTitle: true,
  keywords: [
    "web development company in thrissur",
    "web development company in chalakudy",
    "ecommerce web development company in thrissur",
    "ecommerce website development thrissur",
    "website development company in thrissur",
    "software development company in thrissur",
    "it company in thrissur",
    "jewellery website development thrissur",
  ],
});

export default function WebDevelopmentThrissurPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Web and E-commerce Development for Thrissur and Chalakudy",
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
      "Websites, e-commerce stores and scoped software for Thrissur and Chalakudy businesses, delivered from our office in Korani.",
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
        name: "Are you a web development company based in Chalakudy or Thrissur?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our delivery office is in Korani, Thiruvananthapuram district. We serve businesses in Chalakudy, Thrissur and elsewhere in Kerala remotely with an agreed project brief, staging review and handover.",
        },
      },
      {
        "@type": "Question",
        name: "What is included when you develop an e-commerce website for a Thrissur retailer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We scope catalogue and variants, mobile browsing, account eligibility for payment processing, shipping or pickup, returns, order handling and stock updates before quoting. Share your current sales workflow so we can choose the right store setup.",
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
            Website &amp; E-commerce Development in{" "}
            <span className="text-amber-600">Thrissur &amp; Chalakudy</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For shop owners, service businesses and growing brands in Thrissur, Chalakudy and nearby towns. Our developers work remotely from Korani, Thiruvananthapuram: from business websites with enquiry forms to online stores with a scoped catalogue, checkout and stock workflow. View published package ranges or request a written estimate for your project.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact?service=website#enquiry"
              className="bg-amber-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-amber-700 transition shadow-lg"
            >
              Request Website Estimate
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
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Online store development for Thrissur retailers</h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            If you sell jewellery, clothing or other products, choose a catalogue with WhatsApp enquiries or a full online store with checkout. We agree product variants, payment-provider eligibility, inventory updates, returns, delivery areas, launch milestones and ongoing costs in writing before work starts.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">To compare real implementations, see <Link href="/work/kerala-sellers" className="font-semibold text-amber-800 hover:underline">Kerala Sellers, our own marketplace with product and stock management</Link>, and <Link href="/work/squeeze-berriez" className="font-semibold text-amber-800 hover:underline">Squeeze Berriez, a Kerala beverage product catalogue and ordering website</Link>. Bring your current sales process to the enquiry; a branded custom checkout and a standard platform are different options.</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/contact?service=ecommerce#enquiry" className="px-4 py-2 bg-amber-700 rounded-full text-white font-medium hover:bg-amber-800">Request Store Estimate →</Link>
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

        <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Looking for a web development company serving Chalakudy?</h2>
          <p className="text-gray-700 mb-4">For a local contractor, clinic, consultancy or showroom, a good first release needs clear services, actual areas served, a mobile enquiry path and a way for your team to update the content. If you already have a website, we review existing URLs and contact paths before proposing migration.</p>
          <p className="text-gray-700 mb-4">Share your business type, existing website if any, the services or products you need listed, and whether the visitor should contact your team or order online. We will use that to separate website, store and custom software requirements.</p>
          <p className="text-gray-700 mb-4">See how the team built <Link href="/work/buildwellz" className="font-semibold text-amber-700 hover:underline">BuilDwellz’s Kerala construction website</Link> with a project gallery, service pages and a contact path. It is a Kerala project example, not a claim of a Chalakudy office or guaranteed leads.</p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link href="/contact?service=website#enquiry" className="px-4 py-2 bg-amber-700 rounded-full text-white font-semibold text-sm hover:bg-amber-800">Request a Chalakudy website estimate →</Link>
            <Link href="/website-development-kerala" className="text-amber-700 font-semibold hover:underline">Compare website scope and project handover →</Link>
          </div>
        </div>
        <WorkStoriesBand slugs={["kerala-sellers", "squeeze-berriez", "buildwellz"]} heading="Examples of websites and store software built in Kerala" />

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

