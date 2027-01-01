import Link from "next/link";
import LandingPage from "@/components/seo/LandingPage";
import { posBillingSoftwareKerala } from "@/content/landings";
import { pageMetadata } from "@/lib/seo";

const content: typeof posBillingSoftwareKerala = {
  ...posBillingSoftwareKerala,
  metaTitle: "Billing Software Kerala & GST POS | Retail & Restaurants",
  metaDescription: "Compare GST billing software in Kerala for retail, supermarkets and restaurants. Review receipts, stock, printer compatibility and a scoped POS demo.",
  h1: "Billing Software & GST POS in Kerala",
  lede: "Plan GST billing software for retail shops, supermarkets or restaurants around your counters, stock and equipment. Share your sample bill format, barcode scanner and printer model so we can show a working walkthrough and setup scope before quoting.",
  audience: "Retail shops and supermarkets comparing GST billing software in Kerala, and restaurants that need kitchen order tickets (KOT) and table-wise billing.",
  problem: "Retail teams need stock and payments to match what the counter billed. Restaurant teams need an order to reach the kitchen before the bill is closed. Test those two workflows separately rather than buying a list of features.",
  deliverables: [
    "Retail: scan an item, confirm taxes and discounts, print a receipt, then reconcile returns and stock.",
    "Restaurant: enter a table or takeaway order, send a kitchen order ticket, close the bill and review the shift totals.",
    "Confirm printer and scanner compatibility, tax fields and export format using sample items before launch.",
    "Scope offline operation, extra counters, multi-branch stock and third-party integrations separately.",
  ],
  costs: [{ title: "Request a scoped estimate", text: "Pricing depends on counters, equipment, existing catalogue data and integrations. Ask us to separate setup, equipment and any ongoing costs." }],
  process: [
    { title: "1. Bring an example", text: "Share a sample receipt or kitchen ticket, your current hardware models and your most common sale or return." },
    { title: "2. Walk through a counter shift", text: "Review the item lookup, bill, payment and stock update with sample data before finalising scope." },
    { title: "3. Confirm rollout", text: "Agree which counters and printers are included, who updates the catalogue, and what training and support are in scope." },
  ],
  ownership: "Confirm data exports, backups and responsibility for the system before approving the build.",
  proof: "Our in-house Kerala Sellers platform demonstrates how we build product catalogue, stock, order and payment workflows. For your own billing setup, ask for a walkthrough with sample data. Confirm GST, counter, printer and restaurant-specific needs before quoting.",
  related: [
    { href: "/work/kerala-sellers", label: "Kerala Sellers product and inventory case study" },
    { href: "/web-development-thrissur", label: "Retail web and software development for Thrissur and Chalakudy" },
    { href: "/book?service=software", label: "Book a POS & Billing Demo" },
    { href: "/contact?service=software#enquiry", label: "Request a Scoped Billing Estimate" },
    { href: "/restaurant-website-online-ordering-kerala", label: "Restaurant menus and online ordering" },
    { href: "/odoo-erp-development-kerala", label: "Odoo ERP and inventory development" },
    { href: "/inventory-management-software-kerala", label: "Inventory software for stock, suppliers and warehouses" },
    { href: "/ecommerce-website-development-kerala", label: "Online store development" },
  ],
  faqs: [
    { q: "Can I keep my existing thermal printer and scanner?", a: "Send the model numbers and how they connect. We will confirm compatibility rather than assume every printer or scanner is supported." },
    { q: "What is the difference between restaurant KOT and retail billing?", a: "A kitchen order ticket tells the kitchen what to prepare, before checkout. Retail billing starts with product lookup or scanning and ties the sale to stock." },
    { q: "Can I use the POS if the internet goes down?", a: "Tell us which functions must keep working offline. Confirm the offline workflow and what happens after reconnection during scoping." },
  ],
};

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
  keywords: [
    "billing software kerala",
    "billing software in kerala",
    "gst billing software for retail shops kerala",
    "pos software kerala",
    "hotel billing machine in kerala",
    "restaurant billing software kerala",
    "supermarket billing software kerala",
    "gst billing software trivandrum",
    "retail pos software kerala",
    "barcode billing software kerala",
  ],
});

export default function Page() {
  return (
    <LandingPage content={content}>
      <section className="mb-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 md:p-8">
        <h2 className="mb-3 text-xl font-bold text-gray-900">See a billing and stock workflow before choosing software</h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-700">Our in-house Kerala Sellers marketplace is a real example of product listings, seller dashboards, stock management and order handling. It is not a promise that every POS integration or hardware model is already supported. Show us your sample GST bill, product list and existing printer or scanner, and we can scope the right retail or restaurant workflow.</p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <Link href="/work/kerala-sellers" className="font-semibold text-blue-800 hover:underline">Read the Kerala Sellers case study →</Link>
          <Link href="/contact?service=software#enquiry" className="rounded-full bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800">Request a billing software demo or estimate →</Link>
        </div>
      </section>
    </LandingPage>
  );
}

