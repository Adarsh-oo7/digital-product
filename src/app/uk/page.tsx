import Link from "next/link";
import LandingPage from "@/components/seo/LandingPage";
import { uk as content, internationalContact } from "@/content/internationalRoutes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  absoluteTitle: true,
  locale: "en_GB",
});

export default function Page() {
  return (
    <LandingPage content={content}>
      <section aria-labelledby="uk-estimate" className="mb-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-8">
        <h2 id="uk-estimate" className="text-xl font-bold text-slate-900">Send an agency partnership brief</h2>
        <p className="mt-2 leading-relaxed text-slate-700">Include the client project type, assets you already have, stack, launch date and who will own the repository. Share a non-confidential summary first.</p>
        <Link href={internationalContact.uk} className="mt-4 inline-block rounded-lg bg-blue-700 px-4 py-3 font-semibold !text-white hover:bg-blue-800">Request an agency partnership estimate</Link>
      </section>
      <section aria-labelledby="uk-ai-audit" className="mb-10 rounded-xl border border-gray-200 p-5 sm:p-6">
        <h2 id="uk-ai-audit" className="text-xl font-bold text-gray-900">Technical SEO and AI visibility support for agency clients</h2>
        <p className="mt-2 leading-relaxed text-gray-600">If a client needs more than a website build, scope a separate evidence-led audit: index eligibility, accurate service information, useful buyer answers and reporting. Keep client-facing communication and approval with your agency.</p>
        <Link href="/ai-search-seo-kerala" className="mt-4 inline-block font-semibold text-blue-700 hover:underline">Explore the AI search visibility audit</Link>
      </section>
      <section aria-labelledby="uk-website-proof" className="mb-10 rounded-xl border border-gray-200 p-5 sm:p-6">
        <h2 id="uk-website-proof" className="text-xl font-bold text-gray-900">Relevant UK work</h2>
        <p className="mt-2 leading-relaxed text-gray-600">We built recruitment websites for NOVORA Global Health, including a UK site. See an example of delivering separate websites to a shared brand and a consistent enquiry path across markets.</p>
        <Link href="/work/novora-global-health" className="mt-4 inline-block font-semibold text-blue-700 hover:underline">Read the NOVORA Global Health case study</Link>
      </section>
    </LandingPage>
  );
}
