import LandingPage, { type LandingContent } from "@/components/seo/LandingPage";
import { pageMetadata } from "@/lib/seo";

const content: LandingContent = {
  path: "/inventory-management-software-kerala",
  metaTitle: "Inventory Management Software Kerala | Stock & Purchase",
  metaDescription: "Scope custom stock management software in Kerala for shops, wholesalers and warehouses. Plan SKU records, purchasing, stock transfers and Excel migration.",
  h1: "Inventory management software for Kerala businesses",
  lede: "Move beyond spreadsheets that count stock differently in every branch. Digital Product Solutions scopes custom inventory and stock management workflows around how your team receives goods, sells them, transfers stock and checks physical quantities.",
  audience: "Retailers, wholesalers, spare-parts suppliers and online sellers whose stock, suppliers and purchase records are hard to reconcile. Our development team works from Korani, Thiruvananthapuram and serves businesses across Kerala.",
  problem: "A product can appear available online even though it was sold at a counter. A return, damaged item or stock transfer can change quantities without a trace. Inventory should record not only how many items remain, but why the number changed.",
  deliverables: [
    "Product codes (SKUs), variants, units and barcode requirements mapped to your existing catalogue.",
    "A stock movement register with receiving, sales, returns, transfers and authorised adjustments.",
    "Purchase and supplier workflows, with location-based stock counts and permissions defined before development.",
    "CSV or Excel import and export requirements, with duplicate-item checks and comparison of opening stock totals.",
    "Low-stock, ageing or batch/expiry reports where relevant; agree the report columns, formulas and trigger rules before implementation.",
    "Plan integration with existing POS, accounts or online stores separately, including any API limitations or third-party costs.",
  ],
  process: [
    { title: "1. Map a real stock movement", text: "Bring a sample catalogue and explain one purchase, sale, return and stock adjustment. Remove customer details or other sensitive information from examples." },
    { title: "2. Design the stock records", text: "Agree how units, variants, branches and staff roles work. Establish how physical counts will be compared with system totals." },
    { title: "3. Test with a sample import", text: "Check a small set of representative items, identify duplicate codes, mismatched units and incorrect quantities before migrating real stock." },
    { title: "4. Pilot and reconcile", text: "Agree the opening balance, test selected purchases and sales against expected stock changes, then scope training and handover." },
  ],
  costs: [
    { title: "Custom development estimate", text: "Pricing depends on SKU volume, branches, stock rules, staff roles and integrations. Get a written estimate rather than assuming a fixed price for every inventory workflow." },
    { title: "When a simpler product is enough", text: "A standard stock-and-store product can be a better fit for a small seller. Explore Kerala Sellers if you need an online storefront with stock management, or request custom development if its existing features do not match your workflow." },
  ],
  ownership: "Agree data exports, account ownership, access levels, backups and support before approving the scope. Do not send passwords or confidential sales and customer records in the first enquiry.",
  proof: "Our in-house Kerala Sellers platform is a practical example of a seller dashboard, product catalogue, stock management, orders and payments. It demonstrates our product-development experience; custom purchasing, barcode, reporting and warehouse features need their own scope.",
  related: [
    { href: "/work/kerala-sellers", label: "Read our Kerala Sellers product case study" },
    { href: "/kerala-sellers", label: "Explore Kerala Sellers" },
    { href: "/pos-billing-software-kerala", label: "POS and GST billing software" },
    { href: "/odoo-erp-development-kerala", label: "ERP implementation and broader business operations" },
    { href: "/software-development", label: "Custom software development" },
    { href: "/contact?service=software#enquiry", label: "Discuss your stock management brief" },
  ],
  faqs: [
    { q: "Can I move my existing stock list from Excel?", a: "We can scope a CSV or Excel import. First inspect sample columns, unique product codes, units and quantities. Confirm expected totals and retain the original sheet before migration." },
    { q: "Can stock be tracked for more than one shop or warehouse?", a: "Yes, when included in the custom scope. Agree the stock locations, transfer approval, physical counts and staff permissions before development." },
    { q: "Can it connect to my existing billing software?", a: "Potentially. We check the other software's API, file-export options, permissions and costs before quoting an integration. If no reliable connection exists, we discuss alternatives." },
    { q: "Do I need new barcode equipment?", a: "Not always. Share your scanner or printer model, connection type and required labels. Confirm compatibility on example products before purchasing equipment." },
    { q: "How is inventory software different from POS billing?", a: "Inventory tracks product availability and movement over time. POS records sales at the counter. They can share item and stock records, but the purchasing and stock-reconciliation workflow needs separate planning." },
  ],
  serviceName: "Custom inventory and stock management software development",
  areaServed: ["Thiruvananthapuram", "Kochi", "Thrissur", "Kerala"],
  whatsappText: "Hi DPS, I need inventory software. Business type: __. Approximate items: __. Branches or locations: __. Current system: __.",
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
