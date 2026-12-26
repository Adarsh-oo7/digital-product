import { diaspora } from "@/content/diaspora";

type Market = "uae" | "gcc" | "uk" | "au";

const details = {
  uae: {
    path: "/uae-malayali-business-website-development",
    intro: "Build a website that puts your UAE service areas, active phone number and WhatsApp enquiry route in front of customers. You can discuss the project in Malayalam with the remote delivery team in Kerala.",
    heading: "Start with the information UAE customers need",
    checklist: [
      "A restaurant or salon can show its Dubai or Abu Dhabi location, menu or services, local hours and the best way to book.",
      "A trading or service company can explain which emirates it covers, how to request a quote and whether a catalogue needs checkout.",
      "Confirm translation, checkout eligibility, domain ownership, hosting renewals and who updates the site before approving the build.",
    ],
    malayalam: "യുഎഇയിൽ നിങ്ങളുടെ ബിസിനസിന് വെബ്‌സൈറ്റ് വേണോ? സേവനം നൽകുന്ന എമിറേറ്റുകൾ, ഉപഭോക്താക്കൾ വിളിക്കേണ്ട നമ്പർ, വാട്‌സ്ആപ്പ് വഴി ആരാണ് മറുപടി നൽകുന്നത് എന്നിവ ആദ്യം തീരുമാനിക്കാം. കേരളത്തിലുള്ള ഞങ്ങളുടെ ടീമുമായി മലയാളത്തിൽ സംസാരിക്കാം.",
    proof: { href: "/work/mangrove-moments", label: "Mangrove Moments: hospitality pages and direct enquiries (Kerala project)" },
    hub: { href: "/uae", label: "Website packages and quote process for UAE businesses" },
    faq: { q: "What should I share in the first message?", a: "Include your emirate, main service, preferred language, phone or WhatsApp number, and target launch date. A list of pages or products helps us scope a first quote." },
  },
  gcc: {
    path: "/gcc-malayali-business-digital-solutions",
    intro: "Plan a website, shared enquiry inbox or CRM for your first Gulf market. Discuss the workflow in Malayalam with the Kerala team while keeping local customer contacts and staff ownership clear.",
    heading: "Give each Gulf enquiry a clear owner",
    checklist: [
      "Choose the first market and list the actual areas your team covers in Saudi Arabia, Qatar, Kuwait, Oman, Bahrain or the UAE.",
      "Label each contact by country and route website or WhatsApp enquiries to the staff member responsible for the next reply.",
      "Confirm which country needs its own language content, payment or hosting checks, and who owns the data and pays for renewals.",
    ],
    malayalam: "ഗൾഫിൽ ഒന്നിലധികം രാജ്യങ്ങളിൽ സേവനം നൽകുന്നുണ്ടോ? ഓരോ രാജ്യത്തുനിന്നുമുള്ള അന്വേഷണങ്ങൾ ഏത് നമ്പറിലേക്കാണ് പോകേണ്ടത്, ആരാണ് മറുപടി നൽകേണ്ടത് എന്നിവ ആദ്യം തീരുമാനിക്കാം. ഒരു രാജ്യത്ത് തുടങ്ങി പരീക്ഷിച്ചശേഷം മറ്റിടങ്ങളിലേക്ക് വികസിപ്പിക്കാം.",
    proof: { href: "/work/novora-global-health", label: "NOVORA Global Health: separate recruitment websites for different markets" },
    hub: { href: "/gcc", label: "Gulf website, custom CRM and booking development" },
    faq: { q: "Do we need a separate website for each GCC country?", a: "Not necessarily. When services and teams are shared, clear country contact sections may be enough. We scope separate pages or sites only when coverage, customer needs or operational requirements justify them." },
  },
  uk: {
    path: "/uk-malayali-business-website-development",
    intro: "Give UK customers clear information about your services, local hours and how to reach you. Discuss the build in Malayalam with our Kerala team and agree review windows that fit your UK working day.",
    heading: "Plan a website around how UK customers contact you",
    checklist: [
      "For catering, local services or professional practices, list the towns you actually serve, opening hours and the contact route your team answers.",
      "Decide whether to display prices in GBP, what information enquiry forms need and who approves the content.",
      "Agree who holds the domain and hosting accounts and whether ongoing updates or maintenance are part of the scope.",
    ],
    malayalam: "യുകെയിലെ ഉപഭോക്താക്കൾക്ക് നിങ്ങളുടെ സേവനം എവിടെ ലഭിക്കും, എപ്പോൾ ബന്ധപ്പെടാം, എങ്ങനെ ഒരു ക്വോട്ട് ചോദിക്കാം എന്നത് വെബ്‌സൈറ്റിൽ വ്യക്തമാക്കാം. ആവശ്യങ്ങൾ മലയാളത്തിൽ പറഞ്ഞാൽ കേരളത്തിൽ നിന്നുള്ള ഞങ്ങളുടെ ടീം അതനുസരിച്ച് പദ്ധതി തയ്യാറാക്കും.",
    proof: { href: "/work/novora-global-health", label: "NOVORA Global Health: UK recruitment website project" },
    hub: { href: "/uk", label: "White-label website delivery for UK agencies" },
    faq: { q: "Can we discuss the project in Malayalam but publish in English?", a: "Yes. You can brief the team in Malayalam and agree the English copy for your UK customers. We scope any additional language content separately." },
  },
  au: {
    path: "/australia-malayali-business-website-development",
    intro: "Build an Australian business website with clear local service areas, enquiry hours and a way to request a callback. Our Kerala team can discuss the project with you in Malayalam.",
    heading: "Make Australian service areas and enquiries clear",
    checklist: [
      "For a Perth trade, restaurant or consultancy, list the suburbs you cover and show the Australian number and hours customers can use.",
      "Separate your local customer response times from project review times with the Kerala team. Confirm who receives calls and web enquiries.",
      "Agree who owns the domain and hosting, what ongoing costs to expect, and how forms or a CRM handle customer details.",
    ],
    malayalam: "ഓസ്‌ട്രേലിയയിലെ നിങ്ങളുടെ ബിസിനസിന് വെബ്‌സൈറ്റ് തയ്യാറാക്കുമ്പോൾ സേവനം നൽകുന്ന പ്രദേശങ്ങൾ, വിളിക്കാവുന്ന സമയം, ഫോം വഴി വരുന്ന അന്വേഷണങ്ങൾക്ക് മറുപടി നൽകുന്ന വ്യക്തി എന്നിവ വ്യക്തമാക്കാം. പദ്ധതി മലയാളത്തിൽ ചർച്ച ചെയ്യാം.",
    proof: { href: "/work/care-n-cure-australia", label: "Care N Cure: Perth home-nursing service pages and enquiry paths" },
    hub: { href: "/au", label: "Website development and custom CRM for Perth businesses" },
    faq: { q: "Have you built a website for an Australian business?", a: "Yes. We built the Care N Cure home-nursing website in Perth, including dedicated service pages and a way for visitors to call or enquire." },
  },
};

export function diasporaMarket(market: Market) {
  const d = details[market];
  const base = diaspora(d.path);
  const countryName = { uae: "UAE", gcc: "GCC", uk: "UK", au: "Australia" }[market];
  return {
    ...base,
    lede: d.intro,
    sections: [
      { h2: d.heading, paragraphs: [d.checklist[0]], bullets: d.checklist.slice(1) },
      { h2: "മലയാളത്തിൽ സംസാരിക്കാം", paragraphs: [d.malayalam] },
      {
        h2: "Quote, handover and maintenance",
        paragraphs: [
          "Share the services you offer, language needs and target launch date. Review the written estimate before work starts: what will be built, billing currency, hosting or licence renewals and who approves the content.",
          "The team builds remotely in Kerala, India, not from a local overseas office. We agree domain and hosting ownership, editing access, backup responsibilities and optional support before launch.",
        ],
      },
    ],
    faqs: [
      { q: `Are you based in ${countryName === "Australia" ? "" : "the "}${countryName}?`, a: "No. The development team is in Kerala, India. We plan project reviews around an agreed overlap with your working hours." },
      d.faq,
    ],
    related: [
      d.proof,
      d.hub,
      { href: "/malayali-business-solutions-worldwide", label: "Explore solutions for Malayali businesses worldwide" },
      { href: "/international-business-pricing", label: "Review published starting prices and exclusions" },
      { href: `/contact?service=website&market=${market}#enquiry`, label: "Send a website brief" },
    ],
  };
}
