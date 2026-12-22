import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "SEO Company in Kerala | Technical & Local SEO | DPS",
  description:
    "SEO services for Kerala businesses: technical audits, local search, e-commerce SEO and reporting on qualified enquiries. Request an audit from our Trivandrum team.",
  path: "/seo-services",
  absoluteTitle: true,
  keywords: [
    "best seo company in kerala",
    "ai visibility agency kerala",
    "ai seo company kerala",
    "ai seo specialist kerala",
    "ai seo expert kerala",
    "ai seo expert in kerala",
    "ai seo expert calicut",
    "seo company in kerala",
    "seo company kerala",
    "seo expert in kerala",
    "seo services in kerala",
    "seo services kerala",
    "seo services in trivandrum",
    "seo company in trivandrum",
    "seo agency in trivandrum",
    "ecommerce seo expert kerala",
    "affordable seo company kerala",
    "local seo kerala",
  ],
});

export default function SEOServicesPage() {
  const faqs = [
    {
      q: "What do SEO services in Kerala cost?",
      a: "Local SEO starts at ₹5,000/month. Growth SEO starts at ₹10,000/month and e-commerce or international SEO starts at ₹18,000/month. The scope and monthly fee are confirmed before work starts.",
    },
    {
      q: "Can you help my business get found on Google Maps?",
      a: "Yes. We review your Google Business Profile, local landing pages and business information. Maps visibility varies with relevance, distance and prominence, so we do not guarantee a particular position.",
    },
    {
      q: "How do you report results?",
      a: "We use Search Console for search clicks, impressions and indexing. Where tracking is available, we also report website enquiries and bookings separately from call and WhatsApp button clicks.",
    },
    {
      q: "Do you work with overseas businesses?",
      a: "Yes. Our team works from Thiruvananthapuram and supports projects remotely. You can see the Perth healthcare project in our case studies and discuss your market during a consultation.",
    },
  ];

  const caseStudies = [
    { href: "/work/novora-global-health", location: "United Kingdom · Germany", name: "NOVORA Global Health", imageSmall: "/img/case-study-previews/novora-global-health-360.webp", imageLarge: "/img/case-study-previews/novora-global-health-760.webp", imageWidth: 760, imageHeight: 254, imageAlt: "NOVORA Global Health logo with its globe emblem", detail: "Three recruitment websites with separate paths for employers and healthcare professionals." },
    { href: "/work/care-n-cure-australia", location: "Perth, Australia", name: "Care N Cure Group", imageSmall: "/img/case-study-previews/care-n-cure-perth-360.webp", imageLarge: "/img/case-study-previews/care-n-cure-perth-760.webp", imageWidth: 760, imageHeight: 399, imageAlt: "Care N Cure Group’s Perth home-nursing website preview", detail: "Service and suburb pages for a home-care provider in Western Australia." },
    { href: "/work/kpsc-master", location: "Kerala", name: "KPSC Master", imageSmall: "/img/case-study-previews/kpsc-master-360.webp", imageLarge: "/img/case-study-previews/kpsc-master-500.webp", imageWidth: 500, imageHeight: 500, imageAlt: "KPSC Master’s open-book logo", detail: "A bilingual exam platform organized around syllabus and topic searches." },
    { href: "/work/kerala-sellers", location: "Kerala · In-house project", name: "Kerala Sellers", imageSmall: "/img/case-study-previews/kerala-sellers-marketplace-360.webp", imageLarge: "/img/case-study-previews/kerala-sellers-marketplace-760.webp", imageWidth: 760, imageHeight: 217, imageAlt: "Kerala Sellers marketplace banner featuring products from local shops", detail: "A marketplace our team built with product listings, payments and seller tools." },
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
    name: "SEO Services in Kerala",
    provider: {
      "@type": "LocalBusiness",
      name: "Digital Product Solutions",
      url: "https://www.digitalproductsolutions.in",
    },
    areaServed: [
      "Thiruvananthapuram",
      "Kochi",
      "Kollam",
      "Kozhikode",
      "Kannur",
      "Kottayam",
      "Kerala",
      "Australia",
      "United Arab Emirates",
      "United Kingdom",
    ],
    description:
      "Technical SEO, AI SEO (GEO), E-Commerce SEO, and Google Business Profile optimization by Kerala's engineering-led SEO agency.",
    offers: {
      "@type": "Offer",
      price: "5000",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "5000",
        priceCurrency: "INR",
        unitText: "MONTH",
      },
    },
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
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
                name: "SEO Services Kerala",
                item: "https://www.digitalproductsolutions.in/seo-services",
              },
            ],
          }),
        }}
      />
      <div className="max-w-6xl mx-auto">
        {/* HERO */}
        <div className="text-center mb-20">
          <span className="inline-block bg-green-100 text-green-700 text-sm px-4 py-1 rounded-full mb-4 font-semibold">
            Thiruvananthapuram, Kerala · Technical, Local &amp; E-Commerce SEO
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            SEO Services for <span className="text-green-600">Kerala Businesses</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            If your site shows up on Google but rarely brings enquiries, start with an audit. Our
            Trivandrum team checks which pages get seen, how customers find you on Maps, and
            whether they can reach you easily on mobile. Local SEO starts at <strong>₹5,000/month</strong>.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact?service=seo#enquiry"
              className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition shadow-lg"
            >
              Request an SEO Audit
            </Link>

            <Link
              href="#website-seo-audit"
              className="border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              See the Website SEO Audit Checklist
            </Link>
          </div>
        </div>

        <section id="website-seo-audit" aria-labelledby="website-seo-audit-title" className="mb-20 scroll-mt-28 rounded-3xl border border-green-200 bg-green-50 p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-start">
            <div>
              <p className="mb-2 text-sm font-semibold text-green-800">Start with your most valuable service page</p>
              <h2 id="website-seo-audit-title" className="text-3xl font-bold text-gray-900">Website SEO Audit Checklist</h2>
              <p className="mt-3 text-gray-700">Pick the page for the service you most want to sell. These checks can help you tell whether it has a visibility problem, a click problem, or an enquiry problem.</p>
              <ol className="mt-5 list-decimal space-y-4 pl-6 text-gray-700 marker:font-semibold marker:text-green-800">
                <li><strong>Can Google index it?</strong> Inspect the page in Search Console. Check whether Google can reach it and whether Google selected the URL you intended.</li>
                <li><strong>Do the right people click?</strong> Filter Search Console to that page. Compare the queries, impressions and clicks. If people see the result but rarely click, compare the title and offer with results for those same searches before rewriting.</li>
                <li><strong>Can a buyer take the next step on a phone?</strong> Open the page on mobile, check loading and readability, then try the enquiry form or click-to-call button. Track completed enquiries separately from button clicks.</li>
                <li><strong>Does the page match your local listing?</strong> If you serve customers locally, compare the service, hours and contact details with your Google Business Profile. Use your real location and service area.</li>
              </ol>
              <p className="mt-5 text-sm text-gray-700">Not sure what to fix first? Share one page URL, the customers you want to reach and your main goal. No login details needed for the initial conversation.</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link href="/contact?service=seo#enquiry" className="rounded-full bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800">Request an SEO Audit</Link>
                <Link href="#seo-projects" className="font-semibold text-green-800 underline underline-offset-4">See real projects</Link>
              </div>
            </div>
            <figure className="rounded-2xl border border-green-200 bg-white p-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- Approved, pre-sized project artwork for static export. */}
              <img
                src="/img/case-study-previews/kpsc-master-360.webp"
                width={360}
                height={360}
                alt="KPSC Master bilingual exam platform logo"
                loading="lazy"
                decoding="async"
                className="mx-auto h-24 w-24 rounded-xl object-contain"
              />
              <figcaption className="mt-4 text-sm leading-relaxed text-gray-700">
                <strong className="block text-base text-gray-900">In practice: KPSC Master</strong>
                For our in-house exam platform, we gave syllabus and practice topics their own entry pages. The case study shows what we built and what Search Console recorded.
                <Link href="/work/kpsc-master" className="mt-3 block font-semibold text-green-800 underline underline-offset-4">Read the KPSC Master case study</Link>
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="seo-projects" className="mb-20 rounded-3xl border border-green-100 bg-white p-6 shadow-sm md:p-10">
          <h2 id="seo-projects" className="text-3xl font-bold text-gray-900">SEO and web projects you can explore</h2>
          <p className="mb-6 mt-3 max-w-3xl text-gray-600">
            See what we built, which markets the projects served, and the results each case study documents.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {caseStudies.map((project) => (
              <Link key={project.href} href={project.href} className="overflow-hidden rounded-2xl border border-gray-200 hover:border-green-600 focus-visible:outline-2 focus-visible:outline-green-700">
                <div className="aspect-[16/9] bg-slate-50 px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Pre-sized WebP files for static export. */}
                  <img
                    src={project.imageLarge}
                    srcSet={`${project.imageSmall} 360w, ${project.imageLarge} ${project.imageWidth}w`}
                    sizes="(min-width: 1280px) 240px, (min-width: 640px) 42vw, calc(100vw - 5rem)"
                    width={project.imageWidth}
                    height={project.imageHeight}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="p-5">
                <span className="text-sm text-green-700">{project.location}</span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">{project.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{project.detail}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-green-700">Read the case study →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* WHAT WE DO */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Technical, Local and E-Commerce SEO Deliverables
            </h2>

            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✔</span>
                <div>
                  <strong>
                    Content and structured data:
                  </strong>{" "}
                  Clarify service pages, connect them to relevant work, and add accurate structured data where supported. No placement in AI answers is promised. For a dedicated visibility baseline and audit, see <Link href="/ai-search-seo-kerala" className="font-semibold text-green-800 underline">AI search SEO and AEO/GEO services</Link>.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✔</span>
                <div>
                  <strong>E-Commerce SEO Expert in Kerala:</strong> Category
                  cluster architecture, <code>Product</code> &amp;{" "}
                  <code>Offer</code> schema markup, faceted navigation
                  canonicals, and Core Web Vitals optimization for Shopify,
                  WooCommerce, and custom Next.js stores.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✔</span>
                <div>
                  <strong>Technical SEO:</strong> Review indexing and canonical URLs, audit sitemaps and internal links, and prioritize broken links, soft 404s and slow mobile pages. We agree which fixes are included before work begins.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✔</span>
                <div>
                  <strong>Local search:</strong> Check your Google Business Profile and business information across key directories. See our <Link href="/local-seo-kerala" className="font-semibold text-green-800 underline">local SEO and Maps service</Link>.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✔</span>
                <div>
                  <strong>Search and enquiry reporting:</strong> Agree a baseline and compare complete reporting periods. Track clicks and indexing in Search Console, and report accepted forms or confirmed bookings separately from call and WhatsApp button taps.
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition duration-500 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Affordable SEO Packages in Kerala
            </h2>

            <div className="space-y-5 text-gray-600">
              <div className="p-4 rounded-2xl bg-green-50/70 border border-green-100">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    1. Local SEO Starter Package
                  </h3>
                  <span className="text-green-700 font-extrabold text-lg">
                    ₹5,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Google Business Profile setup &amp; weekly posts, 10 local
                  target keywords, on-page title/schema fixes, and monthly GSC
                  report.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-green-50 border border-green-200">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    2. Growth Technical &amp; AI SEO Package
                  </h3>
                  <span className="text-green-700 font-extrabold text-lg">
                    ₹10,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Up to 25 commercial keywords, high-intent landing pages,
                  crawl and index diagnostics, structured data where appropriate,
                  and competitor research.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-gray-900">
                    3. E-Commerce &amp; International SEO
                  </h3>
                  <span className="text-green-700 font-extrabold text-lg">
                    ₹18,000 / mo
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  Market-specific keyword research, regional page structure,
                  product structured data for eligible pages, speed improvements,
                  and direct access to the developer.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PROCESS */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Engineering-Led SEO Process
          </h2>

          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              "GSC & Crawl Audit",
              "Entity & Keyword Architecture",
              "On-Page, Schema & Speed",
              "Index Monitoring & Enquiry Tracking",
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-md border border-gray-100"
              >
                <div className="text-green-600 font-bold text-xl mb-4">
                  {`0${i + 1}`}
                </div>
                <h3 className="font-semibold text-gray-800">{step}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* RELATED PAGES */}
        <div className="mb-16 bg-green-50 border border-green-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Explore Our Specialised SEO &amp; Regional Hubs
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/local-seo-kerala"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">📍</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  Local SEO Kerala &amp; Kochi
                </div>
                <div className="text-sm text-gray-500">
                  Google Maps &amp; Google ranking services
                </div>
              </div>
            </Link>
            <Link
              href="/digital-marketing-trivandrum"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">🎯</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  Digital Marketing Trivandrum
                </div>
                <div className="text-sm text-gray-500">
                  Trivandrum, Technopark &amp; Attingal
                </div>
              </div>
            </Link>
            <Link
              href="/digital-marketing-kollam"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">🚀</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  Digital Marketing &amp; AI SEO Kollam
                </div>
                <div className="text-sm text-gray-500">
                  SEO &amp; lead growth for Kollam businesses
                </div>
              </div>
            </Link>
            <Link
              href="/seo-services-kannur"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">📈</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  SEO Services Kannur
                </div>
                <div className="text-sm text-gray-500">
                  Best SEO expert &amp; agency in Kannur
                </div>
              </div>
            </Link>
            <Link
              href="/seo-for-doctors-clinics-kerala"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">🏥</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  SEO for Doctors &amp; Clinics Kerala
                </div>
                <div className="text-sm text-gray-500">
                  Healthcare &amp; hospital SEO specialists
                </div>
              </div>
            </Link>
            <Link
              href="/google-ads-management-kerala"
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-400 transition group"
            >
              <span className="text-green-600 font-bold text-lg">💡</span>
              <div>
                <div className="font-semibold text-gray-800 group-hover:text-green-600">
                  Google Ads Management Kerala
                </div>
                <div className="text-sm text-gray-500">
                  ROI-tracked Search &amp; PPC campaigns
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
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

        {/* CTA */}
        <div className="relative bg-green-600 text-white p-14 rounded-3xl text-center overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-500 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-400 rounded-full opacity-20"></div>

          <h2 className="text-4xl font-bold mb-4">
            Starting at ₹5,000 / Month
          </h2>

          <p className="mb-8 text-green-100 text-lg">
            Send your website and the service you want more enquiries for. We’ll discuss what to check first, what we can measure, and which fixes belong in the scope.
          </p>

          <Link
            href="/contact?service=seo#enquiry"
            className="inline-flex items-center justify-center text-center w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-3.5 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold rounded-full bg-white text-blue-600 shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300"
          >
            Request an SEO Audit
          </Link>
        </div>
      </div>
    </section>
  );
}
