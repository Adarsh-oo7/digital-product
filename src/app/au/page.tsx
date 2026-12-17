import Link from "next/link";
import LandingPage from "@/components/seo/LandingPage";
import { au as content, internationalContact } from "@/content/internationalRoutes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
  locale: "en_AU",
});

export default function Page() {
  return (
    <LandingPage content={content}>
      <section aria-labelledby="au-estimate" className="mb-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-8">
        <h2 id="au-estimate" className="text-xl font-bold text-slate-900">Request a Perth project estimate</h2>
        <p className="mt-2 leading-relaxed text-slate-700">Share the Perth suburbs you serve, the service to highlight and how your team should receive enquiries.</p>
        <Link href={internationalContact.au} className="mt-4 inline-block rounded-lg bg-blue-700 px-4 py-3 font-semibold !text-white hover:bg-blue-800">Send a Perth website brief</Link>
      </section>
      <section aria-labelledby="perth-project-proof" className="mb-10 rounded-xl border border-gray-200 p-5 sm:p-6">
        <h2 id="perth-project-proof" className="text-xl font-bold text-gray-900">What we built for Care N Cure in Perth</h2>
        <p className="mt-2 leading-relaxed text-gray-600">We built their home-nursing website with dedicated care service pages, Perth suburb coverage and clear paths for visitors to call or enquire. The website shows the delivered work, not a promise of search rankings or enquiries.</p>
        <Link href="/work/care-n-cure-australia" className="mt-4 inline-block font-semibold text-blue-700 hover:underline">Read the Care N Cure case study</Link>
      </section>
    </LandingPage>
  );
}
