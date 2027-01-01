/**
 * First-party project stories. Only facts we can show: live URL, what shipped,
 * published timeline, and quotes already used on the homepage. No invented
 * traffic, ranking or revenue numbers.
 */
export type WorkStory = {
  slug: string;
  client: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  industry: string;
  where: string;
  timeline: string;
  liveUrl?: string;
  regionalSites?: { href: string; label: string }[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  problem: string;
  whatWeDid: string;
  shipped: string[];
  quote?: { name: string; text: string };
  supplements: { href: string; label: string }[];
};

export const workStories: WorkStory[] = [
  {
    slug: "novora-global-health",
    client: "NOVORA Global Health",
    metaTitle: "NOVORA Global Health Case Study | UK & Germany Healthcare Website",
    metaDescription:
      "See how Digital Product Solutions built NOVORA Global Health’s international, UK and German websites for healthcare recruitment, with clear paths for employers and candidates.",
    h1: "NOVORA Global Health: Three websites for international healthcare recruitment",
    industry: "Healthcare recruitment",
    where: "United Kingdom · Germany · International",
    timeline: "Multi-market website rollout",
    liveUrl: "https://novoraglobalhealth.com/",
    regionalSites: [
      { href: "https://novoraglobalhealth.co.uk/", label: "United Kingdom website" },
      { href: "https://novoraglobalhealth.de/", label: "German-language website" },
    ],
    image: "/img/case-study-previews/novora-global-health-760.webp",
    imageAlt: "NOVORA Global Health logo with its blue and turquoise globe emblem",
    imageFit: "contain",
    problem:
      "A healthcare recruitment consultancy needed to explain two different journeys: employers looking for qualified professionals, and candidates exploring work in the UK or Germany.",
    whatWeDid:
      "We built an international website and separate UK and German-language sites. Each gives employers and candidates a clear place to start and explains the recruitment stages and market-specific pathways before visitors make an enquiry.",
    shipped: [
      "International, United Kingdom and German-language websites",
      "Separate navigation and enquiry paths for employers and healthcare professionals",
      "Market-specific guidance and a shared visual brand across all three sites",
    ],
    supplements: [
      { href: "/website-development", label: "Website development" },
      { href: "/uk", label: "Work with our Kerala team from the UK" },
      { href: "/de", label: "Work with our Kerala team from Germany" },
    ],
  },
  {
    slug: "care-n-cure-australia",
    client: "Care N Cure Group (Perth, Western Australia)",
    metaTitle: "Care N Cure Perth Website Case Study | Healthcare Website & Local SEO",
    metaDescription:
      "How DPS built Care N Cure’s Perth home-nursing website, including service pages, suburb information and clear phone and enquiry paths.",
    h1: "Care N Cure Perth: website and local search architecture for home nursing",
    industry: "Healthcare & Clinical Home Care (Australia)",
    where: "Perth, Western Australia (30+ WA Suburbs)",
    timeline: "Multi-phase platform & SEO rollout",
    liveUrl: "https://carencure.com.au/",
    image: "/img/healthcare.jpg",
    imageAlt: "Care N Cure Group Perth Western Australia healthcare platform engineered by Digital Product Solutions",
    problem:
      "Australian aged-care and home-nursing providers compete against national healthcare directories in high-CPC Perth searches. Without dedicated clinical service architecture and suburb-level local SEO, families searching for private nurses or Support at Home packages cannot find local WA providers.",
    whatWeDid:
      "We engineered and optimized Care N Cure Group's digital platform (carencure.com.au) with clinical care pathways (Private Nursing, Elderly Care, Wound Care, Post-Hospital Care, Support at Home, NDIS Nursing) and 30+ hyper-local Perth suburb hubs (South Perth, Rockingham, Joondalup, Claremont, Nedlands, Canning Vale, Applecross). The project uses Search Console to measure discovery and identify which service and suburb pages need improvement. Search visibility is measured separately from enquiries; rankings vary by search, location and date.",
    shipped: [
      "Clinical service & Support at Home architecture (carencure.com.au)",
      "30+ Perth suburb local SEO landing pages (South Perth, Joondalup, Rockingham, Claremont, Nedlands)",
      "MedicalOrganization, Service & FAQPage JSON-LD structured data",
      "Search Console monitoring and page-level search visibility analysis",
    ],
    supplements: [
      { href: "/au", label: "Website development for Perth businesses" },
      { href: "/local-seo-kerala", label: "Local SEO planning and search visibility" },
      { href: "/website-development-for-hospitals-clinics-kerala", label: "Healthcare & Clinic Web Development" },
      { href: "/seo-services", label: "SEO services in Kerala" },
    ],
  },
  {
    slug: "kpsc-master",
    client: "KPSC Master (EdTech SaaS Platform)",
    metaTitle: "KPSC Master Case Study | EdTech SaaS & 56,155+ Google Search Console Impressions",
    metaDescription:
      "How Digital Product Solutions built and scaled KPSC Master (kpscmaster.in) — generating 56,155+ Google Search Console impressions and 4,223 organic student clicks (7.5% CTR).",
    h1: "KPSC Master: Scaling an EdTech Mock-Test SaaS to 56,155+ Impressions & 4,223 Organic Clicks",
    industry: "EdTech SaaS & Online Exam Platform",
    where: "Kerala (Statewide)",
    timeline: "Ongoing SaaS product & programmatic SEO",
    liveUrl: "https://www.kpscmaster.in/",
    image: "/img/projects/kerala-psc.jpg",
    imageAlt: "KPSC Master EdTech SaaS platform built by Digital Product Solutions",
    problem:
      "Kerala PSC aspirants needed a fast, mobile-first bilingual (Malayalam & English) mock-test engine with instant OMR-style scoring, current affairs, and exam-specific practice banks without slow app downloads.",
    whatWeDid:
      "We engineered KPSC Master (kpscmaster.in) as a high-concurrency web SaaS with interactive timed mock tests, bilingual Malayalam/English question rendering, automated syllabus hubs, and district coaching pages. In verified Google Search Console data over 123 days, KPSC Master achieved 56,155+ organic impressions and 4,223 clicks (7.5% sitewide CTR), ranking Position #1.8 (56.0% CTR) for 'vfa mock test 2026' and Position #2.2 for 'vfa mock test malayalam'.",
    shipped: [
      "Interactive real-time mock test & scoring SaaS engine",
      "Bilingual Malayalam & English question bank architecture",
      "Programmatic exam & syllabus SEO pages across 30+ PSC categories",
      "56,155+ verified Google Search Console impressions & 4,223 organic clicks",
    ],
    supplements: [
      { href: "/education-admission-crm-kerala", label: "Education & Admission CRM Kerala" },
      { href: "/school-education-management-software-kerala", label: "School & EdTech Software Development" },
      { href: "/software-development", label: "Custom Software & SaaS Development" },
      { href: "/saas-development-company-kerala", label: "SaaS product development" },
    ],
  },
  {
    slug: "buildwellz",
    client: "BuilDwellz",
    metaTitle: "BuilDwellz Construction Website Story, Kerala",
    metaDescription:
      "What we built for BuilDwellz: a Kerala construction website with project gallery, services and enquiry — live at buildwellz.in. Timeline about two weeks.",
    h1: "BuilDwellz: a construction company website Kerala buyers can actually check",
    industry: "Construction",
    where: "Kerala (Attingal / Varkala region)",
    timeline: "About 2 weeks",
    liveUrl: "https://www.buildwellz.in/",
    image: "/img/projects/buildwellz.jpg",
    imageAlt: "BuilDwellz construction website built by Digital Product Solutions",
    problem:
      "Serious residential clients look up a builder before they WhatsApp. A folder of site photos is not a company they can verify.",
    whatWeDid:
      "We designed and shipped a public website for BuilDwellz: completed-work gallery, services, and a way to enquire. This page supplements the construction website service page — it is one real job, not a generic “what is a builder website” article.",
    shipped: ["Project gallery", "Construction videos", "Contact and services", "On-page SEO for the live domain"],
    quote: {
      name: "Vipin Mohan, BuilDwellz",
      text: "The team understood our brand and translated it into a clean, high-end digital presence. We started attracting more serious residential clients shortly after launch.",
    },
    supplements: [
      { href: "/construction-website-development-kerala", label: "Construction websites in Kerala" },
      { href: "/website-developer-trivandrum", label: "Speak with our Trivandrum website development team" },
      { href: "/real-estate-builder-website-development-kerala", label: "Builder websites" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "crystal-knot-films",
    client: "Crystal Knot Films",
    metaTitle: "Crystal Knot Films Website Story",
    metaDescription:
      "Wedding-film website we built for Crystal Knot Films — gallery, films, contact. Live at crystalknotfilms.com. About two weeks.",
    h1: "Crystal Knot Films: a wedding-film site that matches the actual work",
    industry: "Wedding films",
    where: "Client in Bangalore; built by the Kerala team",
    timeline: "About 2 weeks",
    liveUrl: "https://crystalknotfilms.com/",
    image: "/img/projects/crystalknot.jpg",
    imageAlt: "Crystal Knot Films wedding website",
    problem:
      "A film studio’s site has to look as considered as the films. Couples compare portfolios before they enquire.",
    whatWeDid:
      "We built a fast, visual site for Crystal Knot Films: wedding gallery, film embeds, services and enquiry. They also link back to Digital Product Solutions from their site — a real referral, not a purchased backlink.",
    shipped: ["Event gallery", "Wedding film embeds", "Contact and services", "Custom SEO"],
    quote: {
      name: "Saif, Crystal Knot Films",
      text: "The team transformed our online presence into something that matches the quality of our films. The improved visibility and structure brought us steady, serious client leads.",
    },
    supplements: [
      { href: "/website-development", label: "Website development" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "squeeze-berriez",
    client: "Squeeze Berriez",
    metaTitle: "Squeeze Berriez Kerala Beverage Website Story",
    metaDescription:
      "Product website for Squeeze Berriez, a Kerala beverage brand. Catalogue, ordering and contact. Live at squeezeberriez.in. About two weeks.",
    h1: "Squeeze Berriez: a Kerala drink brand with a product site, not just Instagram",
    industry: "Beverages / F&B",
    where: "Kerala",
    timeline: "About 2 weeks",
    liveUrl: "https://www.squeezeberriez.in/",
    image: "/img/projects/softdrinks.jpg",
    imageAlt: "Squeeze Berriez product website",
    problem:
      "Retail and hospitality buyers still ask for a URL. An Instagram grid does not show the brand, products and how to order in one place.",
    whatWeDid:
      "We shipped a product-led site: catalogue, ordering path, contact, and SEO for the live domain. No invented “sales up X%” claim — the public proof is the live site and the client’s own words.",
    shipped: ["Product catalogue", "Online ordering", "Contact and services", "On-page SEO"],
    quote: {
      name: "Abhishek, Squeeze Berriez",
      text: "The new website perfectly captures our Kerala roots and premium beverage quality. It helped us build stronger brand trust and attract new retail partnership inquiries.",
    },
    supplements: [
      { href: "/ecommerce-website-development-kerala", label: "E-commerce websites in Kerala" },
      { href: "/small-business-website-kerala", label: "Small business websites" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "mangrove-moments",
    client: "Mangrove Moments",
    metaTitle: "Mangrove Moments Hospitality Website Story",
    metaDescription:
      "Hospitality website for Mangrove Moments: contact, pricing, gallery and activities. Live at mangrovemoments.com. About three weeks.",
    h1: "Mangrove Moments: guests can reach the venue without a middleman page",
    industry: "Hospitality",
    where: "Kerala backwaters",
    timeline: "About 3 weeks",
    liveUrl: "https://www.mangrovemoments.com/",
    image: "/img/moments.jpg",
    imageAlt: "Mangrove Moments hospitality website",
    problem:
      "Activity and stay businesses lose enquiries when guests only find them on someone else’s listing.",
    whatWeDid:
      "We built a site guests can use: contact, pricing, gallery and activities. Mangrove Moments also published a public link to Digital Product Solutions from their own content.",
    shipped: ["Contact", "Pricing", "Gallery", "Activities"],
    quote: {
      name: "Mangrove Moments",
      text: "Now we can reach customers directly.",
    },
    supplements: [
      { href: "/website-development-for-hotels-resorts-kerala", label: "Hotel and resort websites" },
      { href: "/website-developer-trivandrum", label: "Talk to our local website developers" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "mangrove-spot",
    client: "Mangrove Spot",
    metaTitle: "Mangrove Spot Kerala Website Story",
    metaDescription:
      "Hospitality website for Mangrove Spot: contact, pricing, gallery and activities. Live at mangrovespot.in. About three weeks.",
    h1: "Mangrove Spot: a Kerala venue site for contact, pricing and activities",
    industry: "Hospitality",
    where: "Kerala",
    timeline: "About 3 weeks",
    liveUrl: "https://www.mangrovespot.in/",
    image: "/img/spot.jpg",
    imageAlt: "Mangrove Spot website",
    problem: "Visitors searching the venue name need hours, photos and a way to book — not a Facebook cover photo.",
    whatWeDid:
      "Same job as other hospitality work: a clear public site. Mangrove Spot’s own blog links to digitalproductsolutions.in.",
    shipped: ["Contact", "Pricing", "Gallery", "Activities"],
    supplements: [
      { href: "/website-development-for-hotels-resorts-kerala", label: "Hotel and resort websites" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "lemon-caters",
    client: "Lemon Caters and Events",
    metaTitle: "Lemon Caters Kerala Website Story",
    metaDescription:
      "Catering website rebuild for Lemon Caters and Events, plus Google presence work. Live at lemoncaters.in. About three weeks.",
    h1: "Lemon Caters: a catering site and Google listing, not only WhatsApp",
    industry: "Catering and events",
    where: "Kerala",
    timeline: "About 3 weeks",
    liveUrl: "https://lemoncaters.in/",
    image: "/img/lemons.jpg",
    imageAlt: "Lemon Caters and Events website",
    problem: "Catering enquiries that live only in WhatsApp are hard to trust when a family is choosing a vendor for a function.",
    whatWeDid:
      "We rebuilt the public website and worked on Google presence so people can find menus, work samples and a contact path. We do not publish a lead count unless the client has confirmed it for this page.",
    shipped: ["Event gallery", "Service pages", "Contact forms", "Mobile layout"],
    quote: {
      name: "Anvar Riyas, Lemon Caters and Events",
      text: "Digital Product rebuilt our catering website and optimized our Google presence.",
    },
    supplements: [
      { href: "/restaurant-website-online-ordering-kerala", label: "Restaurant and F&B websites" },
      { href: "/website-development", label: "Website development" },
      { href: "/portfolio", label: "All work" },
    ],
  },
  {
    slug: "kerala-sellers",
    client: "Kerala Sellers",
    metaTitle: "Kerala Sellers Marketplace We Built",
    metaDescription:
      "Kerala Sellers is a marketplace our team built for local shops: listings, payments and a seller dashboard. About eight months of product work.",
    h1: "Kerala Sellers: a marketplace we built for Kerala shops, not a template store",
    industry: "Marketplace (in-house product)",
    where: "Kerala",
    timeline: "About 8 months",
    liveUrl: "https://www.keralasellers.in/",
    image: "/img/keralasellers.jpg",
    imageAlt: "Kerala Sellers marketplace",
    problem:
      "Many local sellers only had Instagram and WhatsApp — no shared catalogue, orders or payments in one place.",
    whatWeDid:
      "We developed our own platform with product listings, stock management, payments, order flow and a seller dashboard. It illustrates how our team approaches the everyday workflow of an online store.",
    shipped: ["Seller website and dashboard", "Stock and product management", "Payments", "Order flow"],
    quote: {
      name: "Aromal V VG",
      text: "Kerala Sellers was built to empower local businesses with a powerful yet simple digital marketplace. From product listings to payments and automation, everything was designed for real-world execution.",
    },
    supplements: [
      { href: "/ecommerce-website-development-kerala", label: "E-commerce websites" },
      { href: "/kerala-sellers", label: "Kerala Sellers product page" },
      { href: "/inventory-management-software-kerala", label: "Custom stock and inventory software" },
      { href: "/software-development", label: "Software development" },
    ],
  },
];

export function storyBySlug(slug: string) {
  return workStories.find((s) => s.slug === slug);
}
