import LandingPage, { type LandingContent } from "@/components/seo/LandingPage";
import { pageMetadata } from "@/lib/seo";

const content: LandingContent = {
  path: "/website-migration-services-kerala",
  metaTitle: "Website Migration Services Kerala | Hosting & Domain Transfer",
  metaDescription: "Planning to move a website? DPS scopes hosting migration, domain and SSL setup, backups, URL redirects and pre-launch checks for businesses in Kerala.",
  h1: "Website migration and hosting transfer services in Kerala",
  lede: "Moving an existing website should not mean starting from scratch or losing access to your business email. Our Kerala development team can review the site, plan its move to a suitable host and check what must keep working before a switch.",
  audience: "Business owners moving to a different hosting provider, replacing a developer, moving an online store or updating a site's technology. We also help scope a move when your current server is difficult to maintain.",
  problem: "A hosting change is different from changing a domain name or rebuilding a site. Files and databases must be accounted for, but so must forms, email records, SSL and existing page addresses. Skipping these checks can cause downtime, missed enquiries or broken search-result links.",
  deliverables: [
    "Identify the domain registrar, source host, applications, database, media and required backups.",
    "Review a target hosting environment and its compatibility with your actual website or application.",
    "Plan a reversible cutover with a test or preview site, restore checks and a rollback point before changing live DNS.",
    "Map changed addresses to relevant destination URLs, review canonical tags and update the sitemap if needed.",
    "Check HTTPS, important page URLs, forms, logged-in customer flows where applicable, and email routing records.",
    "Agree post-migration support and hand over the authorised account and configuration details.",
  ],
  costs: [
    { title: "Moving a straightforward site", text: "Estimate after reviewing the platform, storage, host compatibility and available access. Some hosting vendors include migration in eligible plans; confirm their terms before paying for duplicate work." },
    { title: "Complex or rebuilt site", text: "Databases, active stores, integrations, private applications, domain changes and separate email moves require an individual scope and testing plan. Hosting and licence fees are separate unless stated." },
  ],
  process: [
    { title: "1. Inventory the current setup", text: "Share the public site URL, current provider, target provider if known and the problem you want to solve. Identify the authorised account holder." },
    { title: "2. Create and test the destination", text: "Plan backups, restore and compatibility checks. Review a preview before switching the production site." },
    { title: "3. Approve the cutover", text: "Choose a suitable time, document any DNS changes and plan how to preserve email and avoid lost orders or enquiries." },
    { title: "4. Verify and hand over", text: "Check important page responses, SSL, forms and agreed business workflows. Review relevant redirects and search indexing after the move." },
  ],
  ownership: "Keep your domain, hosting and business email accounts in your organisation's name. Access is granted for the agreed tasks, and we plan changes before making them. Do not send account passwords in your initial message.",
  proof: "Digital Product Solutions builds and deploys public websites and web products. Our active Hostinger Agency Partner status gives us a partner relationship with a hosting provider, not a requirement to move every site there. We assess your platform and existing hosting before recommending a destination.",
  related: [
    { href: "/website-maintenance-kerala", label: "Ongoing website maintenance and AMC" },
    { href: "/website-redesign-trivandrum", label: "Redesign or rebuild an existing website" },
    { href: "/website-development-kerala", label: "Business website development" },
    { href: "/work", label: "Our published web project portfolio" },
    { href: "/seo-services", label: "Technical SEO and search visibility support" },
    { href: "/contact?service=website#enquiry", label: "Request a migration review" },
  ],
  faqs: [
    { q: "Can I keep the same website domain?", a: "Usually, yes. A hosting transfer does not inherently require a domain change. Confirm who controls the current domain and which DNS records need to change." },
    { q: "Will my email keep working after the move?", a: "It can remain with its existing email provider. We identify MX and mail authentication records before a DNS change. Any email migration requires its own plan and checks." },
    { q: "Will I lose my Google rankings?", a: "Changes to hosting, domains and URLs can temporarily affect visibility. Preserve useful URLs where possible, map relevant redirects if addresses change and monitor indexing. No ranking or zero-downtime guarantee is implied." },
    { q: "Can you move a WordPress or e-commerce website?", a: "We can assess both. The plan depends on backups, database and plugin compatibility, orders, payment integrations and the destination host. Review these before switching." },
    { q: "Can I move to Hostinger or stay with a different provider?", a: "Yes, subject to compatibility. We can discuss Hostinger or other suitable hosting. The decision should reflect your application, ownership, renewal costs and support requirements." },
  ],
  serviceName: "Website migration and hosting transfer",
  areaServed: ["Thiruvananthapuram", "Kochi", "Thrissur", "Kerala"],
  whatsappText: "Hi DPS, I need website migration. Existing site URL: __. Current host: __. Proposed host: __. Email provider: __.",
};

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
});

export default function Page() {
  return <LandingPage content={content} />;
}
