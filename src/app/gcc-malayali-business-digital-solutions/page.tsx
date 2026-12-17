import DiasporaPage from "@/components/seo/DiasporaPage";
import { diasporaMarket } from "@/content/marketDiaspora";
import { pageMetadata } from "@/lib/seo";

const content = diasporaMarket("gcc");

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: content.absoluteTitle,
  locale: "en_SA",
});

export default function Page() {
  return <DiasporaPage content={content} />;
}
