import LandingPage from "@/components/seo/LandingPage";
import GulfProjectBrief from "@/components/seo/GulfProjectBrief";
import { gcc as content } from "@/content/internationalRoutes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
  locale: "en_SA",
});

export default function Page() {
  return (
    <LandingPage content={content}>
      <GulfProjectBrief region="gcc" />
    </LandingPage>
  );
}
