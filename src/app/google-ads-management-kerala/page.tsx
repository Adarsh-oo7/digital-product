import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Google Ads Management in Kerala | Search & PPC | DPS",
  description:
    "Google Ads management for Kerala businesses: Search campaigns, landing-page checks and enquiry reporting. Management fees and Google ad spend are separate.",
  path: "/google-ads-management-kerala",
  absoluteTitle: true,
  keywords: [
    "google ads agency in trivandrum",
    "ppc in trivandrum",
    "ppc agency kerala",
    "google ads agency in kerala",
    "google ads agency kerala",
    "google advertisement kerala",
    "google ads kerala",
    "google ads services in kerala",
    "google ads expert in kerala",
    "best google ads expert in kerala",
    "google ads consultant trivandrum",
    "google ads consultant kerala",
    "google ads management services in ernakulam",
    "ppc agency trivandrum",
    "google ads kochi",
  ],
});

export default function GoogleAdsManagementKeralaPage() {
  const faqs = [
    { q: "How much does Google Ads management cost in Kerala?", a: "Starter Search management is ₹5,000 per month. The management fee is separate from ad spend, which is paid to Google through your own Google Ads account. Before approving a campaign, check what is included, taxes, and any landing-page or setup costs." },
    { q: "What do you measure as a lead?", a: "We agree what a qualified enquiry looks like. Reports distinguish accepted forms and eligible tracked calls from clicks on call or WhatsApp buttons. Your team can confirm which enquiries were relevant; we do not send sensitive enquiry details to ad platforms." },
    { q: "Can you guarantee leads or a cost per lead?", a: "No. Search demand, location, budget, landing-page performance and how quickly your team responds all matter. We agree a test budget and review what the first results support before recommending expansion." },
    { q: "Who owns the Google Ads account?", a: "You keep ownership and control of your account and billing. We agree access, spending limits, reporting and next steps with you before launch." },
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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Google Ads Agency in Kerala & Trivandrum",
    provider: {
      "@type": "LocalBusiness",
      name: "Digital Product Solutions",
      url: "https://www.digitalproductsolutions.in",
      telephone: "+919400355185",
      priceRange: "₹5000 - ₹15000",
    },
    areaServed: [
      "Thiruvananthapuram",
      "Ernakulam",
      "Kochi",
      "Kollam",
      "Kozhikode",
      "Kerala",
    ],
    description:
      "Google Ads planning, Search campaign management, landing-page checks and enquiry reporting in Kerala.",
    offers: {
      "@type": "Offer",
      price: "5000",
      priceCurrency: "INR",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.digitalproductsolutions.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Google Ads Management Kerala",
        item: "https://www.digitalproductsolutions.in/google-ads-management-kerala",
      },
    ],
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm px-4 py-1 rounded-full mb-4 font-semibold">
            Google Ads Agency in Trivandrum, Kochi &amp; Kerala · Direct PPC Consultant
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Google Ads Management in <span className="text-blue-600">Kerala</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For businesses in Trivandrum and across Kerala that need relevant calls and enquiries, not just traffic. Discuss your service, locations, test budget and lead tracking with <Link href="/adarsh-b-s" className="text-blue-700 underline">Adarsh B S</Link>. Starter management is <strong>₹5,000/month</strong>, separate from the ad budget you pay to Google.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact?service=digital-marketing#enquiry"
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Request a Google Ads Review
            </Link>
            <Link
              href="https://wa.me/919400355185?text=Hi%20Adarsh%2C%20I%20need%20a%20Google%20Ads%20campaign%20for%20my%20business"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              WhatsApp Google Ads Consultant
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Google Ads Services in Kerala We Deliver
            </h2>
            <ul className="space-y-4 text-gray-600">
              {[
                "Search campaigns grouped by service and buying intent, with call or lead form assets where supported",
                "Location targeting matched to the areas your business can actually serve",
                "Performance Max & E-Commerce Google Shopping Feed Optimization",
                "Landing-page checks: offer, mobile contact options and matching search intent",
                "Verify consent-aware measurement and separate enquiry outcomes from button clicks",
                "Review search terms and add negatives to reduce irrelevant clicks",
                "You own the Ads account and pay Google directly; the DPS fee is separate",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Transparent Google Ads Management Packages
            </h2>
            <div className="space-y-4 text-gray-600">
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    1. Local Search Ads Starter
                  </h3>
                  <span className="text-blue-700 font-extrabold text-lg">
                    ₹5,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Search campaign setup for eligible local businesses. Includes keyword planning, location targeting, basic tracking checks and negative keyword review.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    2. Growth PPC + Custom Landing Page
                  </h3>
                  <span className="text-blue-700 font-extrabold text-lg">
                    ₹10,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Multiple campaigns, a scoped landing page and conversion checks. Additional campaign formats depend on eligibility, budget and reliable outcome data.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    3. E-Commerce &amp; International Google Ads
                  </h3>
                  <span className="text-blue-700 font-extrabold text-lg">
                    ₹15,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Merchant Center feed work and market-specific campaign planning where eligible. Confirm regions, integration work and reporting scope in the quote.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-20 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-12">
          <h2 className="mb-3 text-3xl font-bold text-gray-900">What a First Search Campaign Looks Like</h2>
          <p className="mb-4 text-gray-600">For example, a Trivandrum service business can start with one service and a realistic coverage area, using a page that explains what is available and how to book. We check accepted form submissions and trackable calls, review search terms, and agree what the evidence justifies before expanding.</p>
          <p className="text-sm text-gray-600">See how we structured the contact path in our <Link href="/work/care-n-cure-australia" className="font-semibold text-blue-700 underline underline-offset-4">Care N Cure website project</Link>. This is an example of landing-page work, not an advertising results claim.</p>
        </section>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
            Frequently Asked Questions — Google Ads in Kerala
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {faqs.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 bg-blue-50 border border-blue-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Related Services
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                href: "/seo-services",
                icon: "🔍",
                title: "SEO Services for Kerala Businesses",
                desc: "Technical audits and organic search improvements",
              },
              {
                href: "/ai-chatbot-development-kerala",
                icon: "🤖",
                title: "AI Chatbot Development",
                desc: "Route enquiries to the right team when appropriate",
              },
              {
                href: "/digital-marketing-trivandrum",
                icon: "📈",
                title: "Digital Marketing Trivandrum",
                desc: "Full-stack digital marketing in Trivandrum",
              },
              {
                href: "/adarsh-b-s",
                icon: "👨‍💻",
                title: "Consult with Adarsh B S",
                desc: "Founder, AI Consultant & Search Strategist",
              },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-400 transition group"
              >
                <span className="text-blue-600 font-bold text-lg">
                  {item.icon}
                </span>
                <div>
                  <div className="font-semibold text-gray-800 group-hover:text-blue-600">
                    {item.title}
                  </div>
                  <div className="text-sm text-gray-500">{item.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="relative bg-blue-600 text-white p-14 rounded-3xl text-center overflow-hidden">
          <h2 className="text-4xl font-bold mb-4">
            Starting at &#8377;5,000/month
          </h2>
          <p className="mb-8 text-blue-100 text-lg">
            Send your website, target locations and budget. We’ll discuss what is realistic to test and what would count as a qualified enquiry.
          </p>
          <Link
            href="/contact?service=digital-marketing#enquiry"
            className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-full bg-white text-blue-600 shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300"
          >
            Request a Google Ads Review
          </Link>
        </div>
      </div>
    </section>
  );
}
