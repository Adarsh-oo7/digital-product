import CrmLandingPage from "@/components/seo/CrmLandingPage";
import { carDealerCrm } from "@/content/crm-industries";
import { pageMetadata } from "@/lib/seo";

const content: typeof carDealerCrm = {
  ...carDealerCrm,
  metaTitle: "Car Dealer CRM Kerala | WhatsApp Leads & Test Drives",
  metaDescription: "Scope a car dealer CRM in Kerala for used-car and new showrooms: WhatsApp lead management, executive assignment, quotes and test-drive booking.",
  keywords: "car dealer CRM Kerala, used-car showroom WhatsApp lead management, showroom lead management, used car dealer CRM, test drive scheduling",
  h1: "Car Dealer CRM for Kerala Showrooms",
  h1Accent: "Turn WhatsApp enquiries into assigned test drives, quotes and timely follow-up.",
  lede: "DealerCRM is a scoped showroom sales and WhatsApp lead management workflow for new and used-car dealers in Kerala. Walk through how your team captures a vehicle enquiry, assigns an executive, books a test drive and tracks every quote.",
  problem: "A caller wants a test drive, but the WhatsApp history and variant quote sit on another employee’s phone. Give each enquiry an owner and keep the appointment, quote and next action on the same record.",
  why: ["Scope around your branches, executive roles and booking stages.", "This is not an OEM dealer management system. Manufacturer, marketplace and WhatsApp integrations are confirmed separately."],
  proofTitle: "Preview the showroom workflow",
  proof: "The DealerCRM walkthrough is illustrative. It is not a published customer case study or a promise that every integration is included.",
  proofHref: "/contact?service=crm#enquiry",
  proofLinkLabel: "Request a DealerCRM walkthrough",
  related: [
    { href: "/contact?service=crm#enquiry", icon: "📋", title: "Request a showroom demo", desc: "Tell us your branches, lead sources and test-drive process" },
    { href: "/whatsapp-automation-kerala", icon: "💬", title: "WhatsApp follow-up", desc: "Discuss appointment reminders and staff handoff" },
    { href: "/software-development", icon: "💻", title: "Custom software development", desc: "Scope internal tools and integrations" },
  ],
  ctaHeading: "Request a showroom CRM walkthrough",
  searchQueries: ["car dealer CRM Kerala", "used-car showroom WhatsApp lead management", "showroom lead management", "test drive scheduling"],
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
