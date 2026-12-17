import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SEO Services in Kerala | Top Local SEO Agency Trivandrum & Kochi",
  description:
    "Rank #1 on Google with data-driven SEO services in Kerala. Transparent pricing from ₹5,000/mo, Google Maps pack domination, Next.js technical SEO, and direct developer communication.",
  path: "/seo-services-kerala",
  noindex: true,
  canonicalPath: "/seo-services",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
