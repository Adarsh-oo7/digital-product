import type { LandingContent } from "@/components/seo/LandingPage";
import { inr, verifiedPricing } from "@/lib/pricing";

const uaeContact = "/contact?service=website&market=uae#enquiry";
const gulfContact = "/contact?service=website&market=gcc#enquiry";
const ukContact = "/contact?service=web-development&market=uk&audience=agency#enquiry";
const auContact = "/contact?service=website&market=au#enquiry";

export const uae: LandingContent = {
  path: "/uae",
  metaTitle: "Web Design, E-Commerce & Chatbots Dubai, UAE | DPS Kerala",
  metaDescription: "Remote web design, e-commerce and WhatsApp/AI chatbot development for Dubai and UAE small businesses from Kerala. Clear build, hosting and ownership scope.",
  h1: "Website design, e-commerce & chatbots for Dubai & UAE businesses",
  lede: "Scope an affordable small business website, e-commerce store or WhatsApp/AI enquiry chatbot for Dubai and the wider UAE. Our engineering team in Kerala works remotely with 1.5-hour GST–IST overlap, direct developer access and a written scope before work starts.",
  audience: "Dubai and UAE small businesses, e-commerce sellers, clinics, real estate teams, restaurants and recruiters that need a clear quote path, checkout setup or WhatsApp chatbot without large-agency retainers.",
  deliverables: [
    "A business site with the services and areas you actually cover, mobile-friendly pages, and a clear path to your UAE phone or WhatsApp number.",
    "An online store with product pages and checkout scoped against your catalogue, shipping process and UAE merchant account.",
    "Custom AI website chatbots and official WhatsApp Business API enquiry bots (with human staff handoff) scoped to your FAQs and lead fields.",
    "A review of language needs (English and Arabic RTL), navigation and who supplies and approves translated text, before any bilingual build is quoted.",
  ],
  costs: [
    { title: "Basic website", text: `Published starting price: ${inr(verifiedPricing.websiteBasic.from)}. Scope the pages and how enquiries reach your team.` },
    { title: "Standard business website", text: `Published starting price: ${inr(verifiedPricing.websiteStandard.from)}. For businesses that need more pages, content or a more involved enquiry flow.` },
    { title: "E-commerce website", text: `Published starting price: ${inr(verifiedPricing.ecommerce.from)}. Confirm catalogue size, payment and delivery requirements before quoting.` },
  ],
  process: [
    { title: "Share a short brief", text: "Include the emirates you serve, number of pages, required languages, contact channel and target launch date." },
    { title: "Compare the full cost", text: "We itemise the build, domain, hosting and renewals; separate third-party charges and optional ongoing support; and confirm the billing currency in writing." },
    { title: "Test before launch", text: "Review a staging preview and test the key enquiry or ordering path before accepting handover." },
  ],
  ownership: "We do not operate a physical UAE office or handle UAE trade licensing. Agree whose accounts hold the domain, hosting, WhatsApp Business API and source code before starting. Third-party gateway, Meta conversation and hosting renewals are billed directly by those providers. Starting prices above are in INR, not AED quotes.",
  related: [
    { href: "/uae-malayali-business-website-development", label: "Website planning for Malayali businesses in the UAE" },
    { href: "/ai-chatbot-development-kerala", label: "Custom AI & WhatsApp chatbot development" },
    { href: "/whatsapp-automation-kerala", label: "WhatsApp Business API automation & handoff" },
    { href: "/ecommerce-website-development-kerala", label: "E-commerce catalogue and checkout development" },
    { href: "/work/kerala-sellers", label: "Kerala Sellers marketplace platform (real build)" },
    { href: "/gcc", label: "Plan a website or CRM across GCC markets" },
    { href: "/contact?service=web-development&market=uae&audience=agency#enquiry", label: "UAE agency delivery project brief" },
    { href: uaeContact, label: "Send a UAE website or chatbot brief" },
  ],
  faqs: [
    { q: "Do you have a Dubai office?", a: "No. Delivery is remote from Korani, Thiruvananthapuram (Kerala, India). UAE time (GST, UTC+4) is only 1.5 hours behind Kerala (IST, UTC+5:30), giving us nearly full workday overlap for calls and staging reviews." },
    { q: "Can you build a custom AI or WhatsApp chatbot for a Dubai business?", a: "Yes. Share your enquiry volume, common customer questions, CRM or spreadsheet destination and whether you already have a verified WhatsApp Business account. We scope the bot, fallback rules and human handoff before quoting." },
    { q: "Can checkout use our UAE payment provider?", a: "Share the payment provider and merchant account status. An integration is quoted only after gateway eligibility, documentation and test access are confirmed." },
    { q: "Can you scope an affordable website for a Dubai service business?", a: "Yes. Start with the essential service pages and one enquiry route. Add extra languages, a large catalogue or account integrations only if you need them." },
  ],
  serviceName: "Website Development for UAE Small Businesses",
  whatsappText: "Hello DPS, I'd like an estimate for a UAE business website. Emirate: __. Pages or catalogue: __. Target launch: __.",
  areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah"],
};

export const gcc: LandingContent = {
  path: "/gcc",
  metaTitle: "Web Design & Custom CRM for GCC (Riyadh, Doha & Gulf) | DPS",
  metaDescription: "Plan web design in Riyadh, Doha or across Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. Start with one Gulf market and clear delivery scope from Kerala.",
  h1: "Web design & custom CRM for GCC businesses (Riyadh, Doha & Gulf)",
  lede: "Start with one Gulf market and one clear workflow — whether web design for Riyadh, a service portal for Doha, or a CRM that routes leads to the right branch. Delivery is remote from Kerala, India.",
  audience: "Service, trading, logistics and hospitality teams operating in Saudi Arabia (Riyadh, Jeddah), Qatar (Doha), Kuwait, Oman and Bahrain. If you only serve the Emirates, use our UAE website page.",
  problem: "When your team operates in more than one country, visitors need the right contact number and staff need to know who owns the follow-up. A country selector or separate contact page is useful only if the underlying team and service coverage differ.",
  deliverables: [
    "Market-specific service pages based on actual coverage, local contact details and a single enquiry path per visitor.",
    "CRM or booking workflows with country and service routing, follow-up ownership and status reporting.",
    "WhatsApp enquiry routing and human handoff when supported by your existing business account.",
    "Optional localisation scoped by country, including language content, currency display, payment availability and local hosting requirements.",
  ],
  process: [
    { title: "Choose the first market", text: "Share the country, customer languages, service areas and the first workflow you want to test." },
    { title: "Agree delivery and running costs", text: "Review the proposal for build milestones, renewal costs, account ownership and ongoing support before work starts." },
    { title: "Test with your team", text: "Check where a real test enquiry or booking goes and who can pick it up before extending the setup to other countries." },
  ],
  ownership: "Delivery is remote from Kerala (2.5 hours ahead of Saudi Arabia, Qatar, Kuwait and Bahrain; 1.5 hours ahead of Oman and the UAE), with no local Gulf branch office. The written scope names the owner of the domain, hosting, CRM data, source code and integration accounts. Any country-specific hosting, tax invoicing or payment requirement is checked separately before quoting.",
  related: [
    { href: "/uae", label: "Website & chatbot development for UAE businesses" },
    { href: "/gcc-malayali-business-digital-solutions", label: "Digital systems for Malayali business owners in the Gulf" },
    { href: "/work/kpsc-master", label: "KPSC Master bilingual SaaS platform (real build)" },
    { href: "/work/kerala-sellers", label: "Kerala Sellers marketplace & commerce build" },
    { href: "/crm-software-kerala", label: "Custom CRM workflows and follow-up" },
    { href: "/whatsapp-automation-kerala", label: "WhatsApp enquiry routing and staff handoff" },
    { href: "/contact?service=web-development&market=gcc&audience=agency#enquiry", label: "Gulf agency delivery project brief" },
    { href: gulfContact, label: "Send a GCC project brief" },
  ],
  faqs: [
    { q: "Can we start in Qatar or Saudi Arabia and add more markets later?", a: "Yes. Start with one agreed workflow and review which phone numbers, routing, languages and account requirements change when you expand." },
    { q: "Do you operate an office in the Gulf?", a: "No. The development team works from Kerala. Your local team handles customer-facing calls unless the written project scope says otherwise." },
    { q: "What should we send for an estimate?", a: "Share the first country, what the site or CRM needs to do, your current tools and any language or hosting requirements." },
  ],
  serviceName: "Website and Custom CRM Development for Gulf Businesses",
  whatsappText: "Hello DPS, I'd like a GCC project estimate. Country: __. Workflow: __. Current tools: __. Target launch: __.",
  areaServed: ["Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "United Arab Emirates"],
};

export const uk: LandingContent = {
  path: "/uk",
  metaTitle: "White-Label Web Development for UK Agencies | DPS Kerala",
  metaDescription: "A Kerala delivery partner for UK agencies: agree client communication, staging QA, revisions and repository handover before your first white-label build.",
  h1: "White-label web development for UK agencies",
  lede: "Need a build team for a client website, portal or overflow project? Work directly with our developers in Kerala while your agency stays the client's point of contact.",
  audience: "UK creative, marketing and digital agencies with a clear brief and a client relationship they want to retain. Start with one client build or a pilot feature.",
  deliverables: [
    "Delivery under your agency brand, with client contact rules and confidentiality agreed before work starts.",
    "A staging link and an agreed checklist covering supported browsers and devices, navigation, forms and other key user journeys.",
    "An agreed review window and number of revision rounds; new requirements are quoted separately before work continues.",
    "Code transferred to a repository you nominate, with deployment instructions, access handover and third-party dependencies listed.",
  ],
  process: [
    { title: "Brief the first job", text: "Send your project type, target launch, approved designs or requirements, preferred stack and who signs off." },
    { title: "Agree the pilot", text: "Write down milestones, revision limits, expected overlap with UK hours, billing currency, release owner and handover." },
    { title: "Review and accept", text: "Test the staging build against the agreed checklist. Log acceptance issues and confirm who handles launch and ongoing support." },
  ],
  ownership: "Delivery is remote from Kerala, India (morning and early-afternoon UK hours overlap with afternoon and evening IST, 4.5–5.5 hours ahead). We handle engineering, QA and Git repository handover under your agency brand; we do not operate a UK office or provide UK legal/tax advice. Agree repository ownership, IP, licence exclusions and optional post-launch support in the statement of work.",
  related: [
    { href: "/white-label-web-development-india", label: "White-label development scope and handover" },
    { href: "/work/novora-global-health", label: "NOVORA Global Health recruitment websites, including the UK" },
    { href: "/uk-malayali-business-website-development", label: "Website planning for UK Malayali business owners" },
  ],
  faqs: [
    { q: "Do you speak to our clients?", a: "Only if agreed in writing. The default brief identifies your agency as the client contact and names who can approve deliverables." },
    { q: "How many revisions are included?", a: "The count depends on the scope and is agreed before work starts. We separate correction of acceptance defects from requests for new features." },
    { q: "Are you based in the UK?", a: "No. The delivery team is in Kerala, India. We agree project review times around your UK working hours." },
  ],
  serviceName: "White-Label Web Development for UK Agencies",
  whatsappText: "Hello DPS, I'm looking for a UK agency delivery partner. Project: __. Stack: __. Target launch: __. Handover needs: __.",
  areaServed: ["United Kingdom"],
};

export const au: LandingContent = {
  path: "/au",
  metaTitle: "Web Design Services Perth & Healthcare Websites | DPS Kerala",
  metaDescription: "Remote web design services for Perth small businesses and healthcare providers from Kerala. See our Care N Cure Perth work and request a written scope.",
  h1: "Web design services for Perth small businesses & healthcare providers",
  lede: "Get a mobile-friendly service website or custom enquiry CRM for your Perth business — including clinical and home-care providers like Care N Cure Group. Our Kerala team works remotely with agreed reviews in Western Australian time.",
  audience: "Perth healthcare practices, aged-care and NDIS providers, trades, hospitality and professional services that need suburb-clear service pages and direct enquiry tracking without agency lock-in.",
  deliverables: [
    "Website pages for services and Perth suburbs you actually cover, with a clear way to call or enquire.",
    "A website migration plan that identifies URLs to keep, search metadata to carry over and the main enquiry paths to retest.",
    "Optional CRM or booking workflows: assign leads to staff, keep enquiry status visible and agree which form fields are needed.",
    "A staging preview and an agreed handover covering domain, hosting, backups, source code and ongoing support.",
  ],
  process: [
    { title: "Share your first priority", text: "Tell us which suburbs you serve, what visitors should do next, how enquiries are handled now and when you want to launch." },
    { title: "Review a written estimate", text: "Agree scope, milestones, billing currency, hosting and support before the build starts." },
    { title: "Test with your Perth team", text: "Check the main pages and the mobile call and enquiry paths before handover. Agree who handles renewals and maintenance." },
  ],
  ownership: "Delivery is remote from Kerala, India with no Perth office; Western Australian time (AWST, UTC+8) is only 2.5 hours ahead of IST, making same-day calls and staging reviews straightforward. Confirm which accounts and code your business receives, where application data and backups will be hosted, and what optional maintenance includes. Mention AUD in your brief if you want the invoice currency confirmed in writing.",
  related: [
    { href: "/work/care-n-cure-australia", label: "Care N Cure home-nursing website in Perth" },
    { href: "/australia-malayali-business-website-development", label: "Website planning for Malayali businesses in Australia" },
    { href: "/crm-software-kerala", label: "Custom CRM development and enquiry follow-up" },
    { href: "/website-maintenance-kerala", label: "Website maintenance and support options" },
  ],
  faqs: [
    { q: "Do you have a Perth office?", a: "No. Our developers are based in Kerala, India. We agree a Western Australian review window before starting." },
    { q: "Have you delivered a website for a Perth business?", a: "Yes. We built the Care N Cure home-nursing website, including dedicated service pages and paths to call or enquire." },
    { q: "Can you connect a website to our CRM?", a: "Share your current CRM, required fields and access rules. We check compatibility and scope the integration separately." },
  ],
  serviceName: "Website Development for Perth Small Businesses",
  whatsappText: "Hello DPS, I'd like a Perth website estimate. Suburbs: __. Website or CRM need: __. Target date: __.",
  areaServed: ["Perth", "Western Australia", "Australia"],
};

export const internationalContact = { uae: uaeContact, gcc: gulfContact, uk: ukContact, au: auContact };
