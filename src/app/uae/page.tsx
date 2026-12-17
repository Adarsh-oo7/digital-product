import LandingPage from "@/components/seo/LandingPage";
import GulfProjectBrief from "@/components/seo/GulfProjectBrief";
import { uae as content } from "@/content/internationalRoutes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
  locale: "en_AE",
});

export default function Page() {
  return (
    <LandingPage content={content}>
      <GulfProjectBrief region="uae" />
    </LandingPage>
  );
}
