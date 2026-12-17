import CrmLandingPage from "@/components/seo/CrmLandingPage";
import { realEstateCrm } from "@/content/crm-industries";
import { pageMetadata } from "@/lib/seo";

const content: typeof realEstateCrm = {
  ...realEstateCrm,
  metaTitle: "Real Estate CRM Kerala | Property Leads & Site Visits",
  metaDescription: "Scope a real estate CRM for Kerala agents and builders. Track property enquiries, assign follow-up, schedule site visits and review bookings.",
  keywords: "real estate CRM Kerala, property lead management, site visit scheduling, builder lead management Kerala",
  h1: "Real Estate CRM & Lead Management in Kerala",
  h1Accent: "Know who owns each property enquiry and what happens after the site visit.",
  lede: "For property agents and builders: map a lead from your website, portal inbox, WhatsApp or walk-in to the right project and agent, then schedule a follow-up, site visit or booking.",
  why: ["A listing website helps people discover properties. A CRM helps your team work the enquiries after they arrive.", "Start with authorised email forwarding or manual entry if needed. Portal API access is confirmed separately before quoting."],
  proofTitle: "Relevant builder project",
  proof: "BuilDwellz shows our public-facing work for a Kerala builder. It is a website project, not a published CRM deployment. Ask for a walkthrough with sample property enquiries.",
  related: [
    { href: "/contact?service=crm#enquiry", icon: "📋", title: "Request a property CRM walkthrough", desc: "Share your projects, agents and lead sources" },
    { href: "/whatsapp-automation-kerala", icon: "💬", title: "WhatsApp enquiries and reminders", desc: "Discuss first replies and appointment reminders" },
    { href: "/real-estate-builder-website-development-kerala", icon: "🏗️", title: "Builder and real-estate websites", desc: "Public project listings and enquiries" },
    { href: "/software-development", icon: "💻", title: "Custom software development", desc: "Review your portal and integration options" },
  ],
  ctaHeading: "Walk through a property lead from enquiry to booking",
  searchQueries: ["real estate CRM Kerala", "property lead management", "site visit scheduling"],
};

export const metadata = {
  ...pageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: content.path,
    absoluteTitle: true,
  }),
  keywords: content.keywords,
};

export default function Page() {
  return <CrmLandingPage content={content} />;
}
