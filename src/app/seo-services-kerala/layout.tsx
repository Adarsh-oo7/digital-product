import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SEO Services in Kerala | Top Local SEO Agency Trivandrum & Kochi",
  description:
    "SEO services in Kerala: technical audits, Google Maps profile optimisation and direct developer communication. Transparent pricing from ₹5,000/mo; rankings vary.",
  path: "/seo-services-kerala",
  noindex: true,
  canonicalPath: "/seo-services",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
