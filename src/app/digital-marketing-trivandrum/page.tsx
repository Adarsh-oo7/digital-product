import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Digital Marketing Agency in Trivandrum | SEO & Ads | DPS",
  description:
    "A Trivandrum digital marketing agency for local SEO, Google and Meta Ads, social media and lead tracking. Discuss your goals, budget and reporting.",
  path: "/digital-marketing-trivandrum",
  absoluteTitle: true,
  keywords: [
    "digital marketing services in trivandrum",
    "best digital marketing company in trivandrum",
    "digital marketing agency in trivandrum",
    "digital marketing company in trivandrum",
    "digital marketing agency trivandrum",
    "best digital marketing agency in trivandrum",
    "digital marketing trivandrum",
    "digital marketing in trivandrum",
    "digital marketing agency in attingal",
    "digital marketing in attingal",
    "digital marketing companies in trivandrum",
  ],
});

export default function DigitalMarketingTrivandrum() {
  const faqs = [
    { q: "How much does digital marketing cost in Trivandrum?", a: "Social media management starts at ₹3,000 per month. Paid campaign management starts at ₹10,000 per month, and combined packages start at ₹15,000 per month. Confirm campaign scope and ad spend in your quote." },
    { q: "Should I start with local SEO or paid ads?", a: "Local SEO helps customers find your business in organic search and Maps. Search ads can test which services generate interest sooner. The right place to start depends on your budget, competition and how quickly you need enquiries." },
    { q: "Which results will you report?", a: "Reports separate search visibility and ad clicks from contact form submissions and booking requests. Call and WhatsApp clicks indicate interest, not confirmed enquiries." },
    { q: "How soon will I see results?", a: "Ads can start collecting data once approved and running. Organic search usually takes longer. Timing depends on your website, the competition and demand; neither rankings nor enquiries are guaranteed." },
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.digitalproductsolutions.in" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.digitalproductsolutions.in/services" },
      { "@type": "ListItem", "position": 3, "name": "Digital Marketing Trivandrum", "item": "https://www.digitalproductsolutions.in/digital-marketing-trivandrum" }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Marketing Services Trivandrum",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Digital Product Solutions",
      "url": "https://www.digitalproductsolutions.in",
      "telephone": "+919400355185",
      "priceRange": "₹3000 - ₹15000"
    },
    "areaServed": [
      { "@type": "City", "name": "Thiruvananthapuram" },
      { "@type": "State", "name": "Kerala" }
    ],
    "description": "High-impact digital marketing, social media, local SEO, Google Ads, and WhatsApp automation in Trivandrum.",
    "offers": {
      "@type": "Offer",
      "price": "3000",
      "priceCurrency": "INR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "3000",
        "priceCurrency": "INR",
        "unitText": "MONTH"
      }
    }
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <div className="max-w-6xl mx-auto">

        {/* H1 HERO SECTION */}
        <div className="text-center mb-20">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm px-4 py-1 rounded-full mb-4 font-semibold uppercase tracking-wider">
            Thiruvananthapuram · Local SEO, Paid Search and Social Media
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Digital Marketing Agency in <span className="text-blue-600">Trivandrum</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We help businesses in Trivandrum and Attingal get found through local SEO, Google Ads and Meta Ads. We improve the pages prospects land on and track which campaigns lead to enquiries. Social media management starts at ₹3,000 per month.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/contact?service=digital-marketing#enquiry" className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
              Book a Marketing Consultation
            </Link>
            <Link href="https://wa.me/919400355185?text=Hi%2C%20I%20need%20digital%20marketing%20in%20Trivandrum" target="_blank" rel="noopener noreferrer" className="border border-gray-300 bg-white text-gray-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
              Consult with our Marketing Lead
            </Link>
          </div>
        </div>

        <section className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">See How We Approach Search and Enquiries</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-gray-900">Care N Cure Group, Perth</h3>
              <p className="text-sm text-gray-600 mb-2">See how we organized healthcare service pages around what local families search for.</p>
              <Link href="/work/care-n-cure-australia" className="font-semibold text-blue-700 underline underline-offset-4">Read the healthcare search case study</Link>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Mangrove Moments, Kerala</h3>
              <p className="text-sm text-gray-600 mb-2">See how we gave guests a direct way to check pricing, explore activities, and contact the venue.</p>
              <Link href="/work/mangrove-moments" className="font-semibold text-blue-700 underline underline-offset-4">Read the hospitality website case study</Link>
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-600">Looking specifically for organic search? <Link href="/seo-services" className="font-semibold text-blue-700 underline underline-offset-4">Explore our SEO services in Kerala</Link>.</p>
        </section>

        {/* SECTION: OUR CORE SERVICES */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Our Core Marketing Services</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            If people see your business but don’t get in touch, we check the offer, the landing page and the next step before recommending more traffic.
          </p>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-blue-100 text-blue-600 rounded-lg text-sm">🔍</span> Local SEO &amp; Google Business Profile
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We help people find accurate hours, service areas and enquiry options. See how our <Link href="/local-seo-kerala" className="font-semibold text-blue-700 underline">Google Business Profile and local SEO work</Link> handles listings, local pages and reviews.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Precise Local Schema Markup (LocalBusiness, GeoCoordinates)</li>
                <li>✔ Google Maps Profile Audit & Optimization</li>
                <li>✔ Local citation building (JustDial, Sulekha, KeralaBiz)</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-purple-100 text-purple-600 rounded-lg text-sm">📈</span> Paid Ads (Google & Meta)
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We plan Google Search or Meta campaigns around your services and budget. Our <Link href="/google-ads-management-kerala" className="font-semibold text-blue-700 underline">Google Ads management service</Link> explains ownership, media spend and what goes into a report.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Google Search, Display, and YouTube campaigns</li>
                <li>✔ Meta Ads (Facebook & Instagram) demographic setups</li>
                <li>✔ Landing-page and tracking checks before launch</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-green-100 text-green-600 rounded-lg text-sm">💬</span> WhatsApp Cloud API Automation
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                A WhatsApp click opens a conversation path, not a confirmed lead. With approved workflows, people can ask about availability, request a catalogue or reach the right team member.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ WhatsApp order button captures</li>
                <li>✔ Transactional alerts and receipts setup</li>
                <li>✔ Conversational AI chatbot setups</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-orange-100 text-orange-600 rounded-lg text-sm">📱</span> Social Media Management
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We curate professional reels, posters, and educational posts customized for Trivandrum demographics, managing your Instagram, Facebook, and LinkedIn profiles to increase organic brand credibility.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Custom content calendars & graphic designs</li>
                <li>✔ Reel copywriting & optimization</li>
                <li>✔ Community management and reviews building</li>
              </ul>
            </div>
          </div>
        </div>

        {/* SECTION: TRANSPARENT PRICING TABLE */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Flat, Transparent Pricing</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            The figures below are service fees, not ad spend. Confirm setup, media budget and ongoing scope before launch.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
              <h3 className="font-bold text-gray-900 text-xl mb-2">Social Booster</h3>
              <p className="text-gray-500 text-xs mb-6">Ideal for local cafes, retail boutiques, or gym clinics.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">₹3,000<span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ 8 Custom Social Graphics</li>
                <li>✔ Bio & Profile Optimization</li>
                <li>✔ Basic Local SEO setup</li>
                <li>✔ Automated WhatsApp Link</li>
                <li>✔ Monthly transparent progress report</li>
              </ul>
              <Link href="/contact?service=digital-marketing#enquiry" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition text-sm">
                Get Started
              </Link>
            </div>

            <div className="bg-white border-2 border-blue-500 p-8 rounded-3xl shadow-md relative">
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-bold uppercase">Best Value</span>
              <h3 className="font-bold text-gray-900 text-xl mb-2">Lead Generator</h3>
              <p className="text-gray-500 text-xs mb-6">Ideal for regional clinics, builders, or resorts seeking direct bookings.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">₹10,000<span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ Google Search Ads management</li>
                <li>✔ Meta Instagram Ads setup</li>
                <li>✔ Next-gen fast Landing Page setup</li>
                <li>✔ WhatsApp automated capture setup</li>
                <li>✔ Monthly organic conversions report</li>
              </ul>
              <Link href="/contact?service=digital-marketing#enquiry" className="block text-center bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition text-sm">
                Get Started
              </Link>
            </div>

            <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
              <h3 className="font-bold text-gray-900 text-xl mb-2">Market Domination</h3>
              <p className="text-gray-500 text-xs mb-6">Best for competitive schools, hospitals, or export manufacturers.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">₹15,000<span className="text-sm font-normal text-gray-500">/mo</span></div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ Full SEO & Maps Pack optimization</li>
                <li>✔ Google & Meta Ads management</li>
                <li>✔ WhatsApp API chatbot integration</li>
                <li>✔ Content marketing & copywriting</li>
                <li>✔ Direct engineer access & priority support</li>
              </ul>
              <Link href="/contact?service=digital-marketing#enquiry" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition text-sm">
                Get Quote
              </Link>
            </div>
          </div>
        </div>

        {/* SECTION: AUTOMATION & AI EDGE */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Integrated Automation & Conversational AI
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                We report Search Console visibility and campaign spend separately from accepted forms, calls where measured and qualified enquiries your team confirms. WhatsApp clicks are shown as intent, not leads.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                Where it fits your workflow, we can connect <Link href="/whatsapp-automation-kerala" className="font-semibold text-blue-700 underline underline-offset-4">WhatsApp automation</Link> and conversational AI to answer common questions or route appointment requests to your team.
              </p>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                <span className="font-bold text-green-700 block text-sm mb-1">💬 Automated WhatsApp Capture</span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Connect visitors to your WhatsApp Business app instantly. Capture their mobile number and send automated service pricing cards.
                </p>
              </div>
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                <span className="font-bold text-purple-700 block text-sm mb-1">🤖 AI Assistant Integration</span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  An embedded AI chatbot answers common FAQs, records client requirements, and collects contact details 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: WHY TRIVANDRUM & KERALA BUSINESSES CHOOSE US */}
        <div className="mb-20 bg-blue-50 border border-blue-100 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Kerala Businesses Choose Digital Product Solutions</h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-sm max-w-3xl">
            From Thiruvananthapuram, we plan around the service a customer is looking for and what they need to know before contacting you.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🏨 Hotels in Kovalam</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Show packages, availability and a direct enquiry option to travellers considering a stay in Kovalam.
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🏥 Clinics in Pattom</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Make your clinic easier to find in Thiruvananthapuram by keeping its location, opening hours and appointment options up to date.
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🛍️ Shops in Attingal</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Drive regional retail foot traffic to your physical store location by listing and ranking high-intent queries matching your product catalogue.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION: FAQs */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {faqs.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: STRONG CALL-TO-ACTION */}
        <div className="relative bg-blue-600 text-white p-12 md:p-16 rounded-3xl text-center overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400 rounded-full opacity-20"></div>
          <h2 className="text-4xl font-bold mb-4">Find Out What’s Holding Back Your Enquiries</h2>
          <p className="mb-8 text-blue-100 max-w-xl mx-auto text-base">
            Share your website, service area and the enquiries you want more of. We’ll review your search visibility, website and contact options, then suggest what to fix first.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <Link href="/contact?service=digital-marketing#enquiry" className="px-8 py-4 font-semibold rounded-full bg-white text-blue-600 shadow-md hover:bg-gray-100 transition duration-300">
              Book a Marketing Consultation
            </Link>
            <Link href="https://wa.me/919400355185?text=Hi%2C%20I%20need%20a%20free%20marketing%20audit" className="px-8 py-4 font-semibold rounded-full bg-blue-500 text-white border border-white/20 hover:bg-blue-400 transition duration-300">
              Message Us on WhatsApp
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
