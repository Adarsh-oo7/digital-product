import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title:
    "Mobile App Development in Kerala | Android & iOS",
  description:
    "Plan a custom Android, iOS or Flutter app with a Kerala team. See what goes into scope, launch and source-code handover. Quotes from ₹25,000.",
  path: "/app-development-kerala",
  absoluteTitle: true,
  keywords: [
    "best mobile app development company in kerala",
    "app development company in kerala",
    "app developers in kerala",
    "app development company in thiruvananthapuram",
    "app development cost in thiruvananthapuram",
    "app development company in kochi",
    "android app development company in kerala",
    "android app development company cochin",
    "flutter application development company kerala",
    "ios app development company kerala",
    "best mobile app development company in trivandrum",
    "best mobile app development company in kochi",
  ],
});

export default function AppDevelopmentKeralaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does custom app development in Kerala cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Published starting budgets are ₹25,000 for a Lite MVP catalog, ₹50,000 for a custom app and ₹1,20,000 for an enterprise platform. The proposal confirms platforms, features, hosting, store accounts and support before work starts."
        }
      },
      {
        "@type": "Question",
        "name": "Which platforms and frameworks do you use for app building?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We scope Flutter or React Native for shared Android and iOS development where suitable. Platform-specific features and device testing are agreed before the build."
        }
      },
      {
        "@type": "Question",
        "name": "What should I compare when choosing an app development team?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Compare the written scope, supported devices, acceptance tests, milestones, third-party costs, code handover and support plan. You can discuss technical requirements directly with our developers."
        }
      },
      {
        "@type": "Question",
        "name": "Do I own the full application source code?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We agree repository access, custom source-code ownership, third-party licence exclusions, hosting and data handover in the written proposal."
        }
      },
      {
        "@type": "Question",
        "name": "Will you upload my app to the Google Play Store & Apple App Store?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We can prepare release builds and assist with developer accounts and store submission where scoped. Final approval depends on Google or Apple review and compliance requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide offline functionality in your apps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If your app needs offline features, we agree what can be cached, secured and synchronized when connectivity returns. Not every action can work offline."
        }
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mobile App Development Kerala",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Digital Product Solutions",
      "url": "https://www.digitalproductsolutions.in",
      "telephone": "+919400355185",
      "priceRange": "₹25000 - ₹120000"
    },
    "areaServed": {
      "@type": "State",
      "name": "Kerala"
    },
    "description": "High-performance Android and iOS mobile app development services for businesses and startups in Kerala.",
    "offers": {
      "@type": "Offer",
      "price": "25000",
      "priceCurrency": "INR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "25000",
        "priceCurrency": "INR",
        "unitText": "ONE_TIME"
      }
    }
  };

  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.digitalproductsolutions.in/" },
          { "@type": "ListItem", position: 2, name: "App Development Kerala", item: "https://www.digitalproductsolutions.in/app-development-kerala" },
        ],
      }) }} />
      <div className="max-w-6xl mx-auto">

        {/* H1 HERO SECTION */}
        <div className="text-center mb-20">
          <span className="inline-block bg-purple-100 text-purple-700 text-sm px-4 py-1 rounded-full mb-4 font-semibold uppercase tracking-wider">
            Smarter, Faster, More Transparent Mobile Apps
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Premium <span className="text-purple-600">Mobile App Development Company in Kerala</span>
            <br /> Native iOS & Android Quality
          </h1>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Plan an Android or iOS app with our{" "}
            <strong>mobile app development team in Kerala</strong>. Published starting budgets begin at ₹25,000. Agree your app features, device support, testing, timeline and handover directly with the developers.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="bg-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-purple-700 transition shadow-lg hover:shadow-xl"
            >
              Start Your App Project
            </Link>
            <Link
              href="https://wa.me/919400355185?text=Hi%2C%20I%20need%20mobile%20app%20development%20in%20Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 bg-white text-gray-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Talk directly to developers
            </Link>
          </div>
        </div>

        {/* SECTION: THE PROBLEM WITH TYPICAL AGENCIES */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              What to check before you choose an app development team
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Before agreeing a project, use these four checks to compare proposals and avoid ambiguity.
            </p>
            <ul className="space-y-4 mb-8 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg">✔</span>
                <div>
                  <strong>Written scope and cost:</strong> Agree users, screens, integrations, third-party costs and milestones before paying for development.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg">✔</span>
                <div>
                  <strong>Device and performance tests:</strong> Test agreed Android and iOS devices, launch time, data use and the important customer journey in staging.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg">✔</span>
                <div>
                  <strong>Developer communication:</strong> Identify who handles technical decisions, reviews, defects and launch acceptance.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg">✔</span>
                <div>
                  <strong>Launch and discovery:</strong> Agree app-store submissions, website discovery and analytics separately where needed. No ranking or download guarantee.
                </div>
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed text-center font-medium bg-purple-50 p-6 rounded-2xl border border-purple-100">
              💡 <strong>The Digital Product Solutions Difference:</strong> We discuss the project directly with you, confirm a written estimate and milestones, and test the agreed release before handover.
            </p>
          </div>
        </div>

        {/* SECTION: OUR CORE SERVICES */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Our App Development Services</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Everything you need to launch a high-performance app on Google Play Store and Apple App Store.
          </p>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-purple-100 text-purple-600 rounded-lg text-sm">📱</span> Cross-Platform (Flutter / React Native)
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We build high-performance applications using Flutter and React Native. A shared codebase can reduce duplicate development work; native modules, device tests and support needs vary by project.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Shared React Native / Flutter components</li>
                <li>✔ Pixel-perfect native responsive layouts</li>
                <li>✔ Optimized device memory utilization</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-green-100 text-green-600 rounded-lg text-sm">🔒</span> Secure Backend & Payments
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We scope authentication, database access and payment gateway integrations. Merchant eligibility, gateway rules, security requirements and test access are checked before integration.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Secure PostgreSQL / Firebase database setups</li>
                <li>✔ Payment gateway integrations subject to eligibility and provider fees</li>
                <li>✔ Session tokens and data encryption</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-blue-100 text-blue-600 rounded-lg text-sm">🌐</span> Offline Mode Capabilities
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Kerala's mobile connectivity can fluctuate. We integrate secure local databases (SQLite/Hive) so your customers can browse catalogs, read booking records, and draft orders without an active internet connection.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ SQLite / Hive local client caching</li>
                <li>✔ Automated sync algorithms when connection returns</li>
                <li>✔ Low network data consumption</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-2 bg-orange-100 text-orange-600 rounded-lg text-sm">🚀</span> Store Submission & Support
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We can prepare release bundles, store assets and submission support as agreed. Google and Apple decide approval; ongoing maintenance and third-party costs are confirmed in the proposal.
              </p>
              <ul className="text-xs text-gray-500 space-y-2">
                <li>✔ Google Play Console deployment</li>
                <li>✔ Apple App Store Connect configuration</li>
                <li>✔ Scoped debugging and crash support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* SECTION: TRANSPARENT PRICING TABLE */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Transparent App Packages</h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            Published starting budgets for planning only. Confirm features, ownership, licences, review dates and support in a written estimate.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
              <h3 className="font-bold text-gray-900 text-xl mb-2">Lite MVP</h3>
              <p className="text-gray-500 text-xs mb-6">Ideal for product catalogs, basic listings, and startup concepts.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">From ₹25,000</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ Hybrid Android & iOS Build</li>
                <li>✔ Basic Content Dashboard</li>
                <li>✔ WhatsApp order button</li>
                <li>✔ Agreed milestones and delivery plan</li>
                <li>✔ Agreed source-code handover</li>
              </ul>
              <Link href="/contact" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition text-sm">
                Get Started
              </Link>
            </div>

            <div className="bg-white border-2 border-purple-500 p-8 rounded-3xl shadow-md relative">
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white text-xs px-3 py-1 rounded-full font-bold uppercase">Popular</span>
              <h3 className="font-bold text-gray-900 text-xl mb-2">Custom App</h3>
              <p className="text-gray-500 text-xs mb-6">Ideal for retail shops, delivery apps, and clinic scheduling systems.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">From ₹50,000</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ Native-feel Android & iOS compilations</li>
                <li>✔ Custom Admin Control Panel</li>
                <li>✔ Razorpay / UPI Integration</li>
                <li>✔ Google Maps integration</li>
                <li>✔ Scoped maintenance support</li>
              </ul>
              <Link href="/contact" className="block text-center bg-purple-600 text-white py-3 rounded-full font-semibold hover:bg-purple-700 transition text-sm">
                Get Started
              </Link>
            </div>

            <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
              <h3 className="font-bold text-gray-900 text-xl mb-2">Enterprise Platform</h3>
              <p className="text-gray-500 text-xs mb-6">Best for complex multi-vendor markets or offline ERP sync systems.</p>
              <div className="text-3xl font-bold text-gray-900 mb-6">₹1,20,000+</div>
              <ul className="space-y-3 text-sm text-gray-600 mb-8 border-t border-gray-100 pt-6">
                <li>✔ Custom Multi-Tenant Database</li>
                <li>✔ Advanced offline data caching</li>
                <li>✔ Real-time updates & notifications</li>
                <li>✔ Integration with ERP systems (like Odoo)</li>
                <li>✔ Direct engineer access and agreed support terms</li>
              </ul>
              <Link href="/contact" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition text-sm">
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
                Smarter Apps Powered by AI & WhatsApp
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                Automation can support the app when it solves a clear user or business need.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                Optional automation can include approved WhatsApp receipts and reminders, OTP logins or AI booking requests. We agree integrations, privacy, provider fees, template approvals and human handoff before including them in the estimate.
              </p>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl">
                <span className="font-bold text-purple-700 block text-sm mb-1">💬 WhatsApp Cloud API Integration</span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Send transactional reminders, receipt PDFs, and dispatch alerts directly to your client's WhatsApp account automatically.
                </p>
              </div>
              <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                <span className="font-bold text-green-700 block text-sm mb-1">🤖 In-App AI Chatbot Assistants</span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Scope an in-app assistant for approved answers, support requests and handoff to staff.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: WHY TRIVANDRUM & KERALA BUSINESSES CHOOSE US */}
        <div className="mb-20 bg-purple-50 border border-purple-100 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Example app workflows for Kerala businesses</h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-sm max-w-3xl">
            Based in Trivandrum, our team can scope workflows like these. They are illustrative ideas, not claims of completed client apps:
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🏨 Hotels in Kovalam</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Provide custom room-service apps, local itinerary booking catalogs, and digital QR menu systems for guests, bypassing high OTA fees.
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🏥 Clinics in Pattom</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Deploy patient record viewers, direct doctor booking schedules, and automated token notifications, optimizing daily clinic footfall.
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-100">
              <span className="font-bold text-gray-900 block mb-2">🛍️ Shops in Attingal</span>
              <p className="text-xs text-gray-500 leading-relaxed">
                Connect your retail storefront directly with your buyers' phones. Offer local home deliveries with Google Maps routing coordinates.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION: FAQs */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            {faqSchema.mainEntity.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION: STRONG CALL-TO-ACTION */}
        <div className="relative bg-purple-600 text-white p-12 md:p-16 rounded-3xl text-center overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-400 rounded-full opacity-20"></div>
          <h2 className="text-4xl font-bold mb-4">Build Your Custom Mobile App</h2>
          <p className="mb-8 text-purple-100 max-w-xl mx-auto text-base">
            Tell us your first user journey, platforms, integrations and target launch date. We can discuss the project and scope the design and timeline.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <Link href="/contact" className="px-8 py-4 font-semibold rounded-full bg-white text-purple-600 shadow-md hover:bg-gray-100 transition duration-300">
              Request Free Consultation
            </Link>
            <Link href="https://wa.me/919400355185?text=Hi%2C%20I%20want%20to%20scope%20a%20mobile%20app%20project" className="px-8 py-4 font-semibold rounded-full bg-purple-700 text-white border border-white/20 hover:bg-purple-800 transition duration-300">
              💬 WhatsApp a Developer
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
