import { pageMetadata } from "@/lib/seo";
import PortfolioClient from "./PortfolioClient";

export const metadata = pageMetadata({
  title: "Portfolio | Web Development & Software Projects in Kerala",
  description:
    "Explore client websites, e-commerce stores, custom software and in-house SaaS projects by Digital Product Solutions in Kerala.",
  path: "/portfolio",
  keywords: [
    "Web Development Portfolio Kerala",
    "Website Design Trivandrum",
    "Digital Product Solutions Portfolio",
    "E-commerce Projects Kerala",
  ],
});

export default function Page() {
  return <PortfolioClient />;
}