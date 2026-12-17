# DPS SEO implementation and local release checks

Date: 18 December 2026 (IST)  
Checkout: Digital Product Solutions, origin `Adarsh-oo7/digital-product`, local `master`, baseline `070f58d`. The checkout was clean at inspection. Work is saved but not committed, pushed, indexed, or deployed.

## What was inspected

The site is a Next.js App Router / React static export served by GitHub Pages. GitHub Actions uses Node 20. The website itself has no application server or production database; Contact, Booking and the international enquiry component use an existing FormSubmit AJAX destination. Metadata is mostly generated through `src/lib/seo.ts`; entity schema lives in the root layout. The URL allowlist and post-build script generate `sitemap.xml`; the sitemap already included the priority pages. The initial metadata inventory found 151 route entry files with explicit metadata. Three unlinked aliases were intentionally kept out of the index or canonicalised to an existing page. No redirect, canonical owner, official address, phone, analytics property, account, or application data changed.

## Service pages and search targets

| Existing route | Primary buyer intent and implementation |
| --- | --- |
| `/seo-services` | SEO company in Kerala; technical/local audit scope, reporting, proof and audit request. |
| `/digital-marketing-trivandrum` | Digital marketing agency in Trivandrum/Thiruvananthapuram; SEO, ads, enquiry reporting and service contact. |
| `/local-seo-kerala` | Local SEO and Google Business Profile help; explicit audit and local visibility work, without placement promises. |
| `/google-ads-management-kerala` | Google Ads management in Kerala; third-party ad spend separate, measured enquiries and clear scope. |
| `/pos-billing-software-kerala` | Billing and GST POS software Kerala; retail and restaurant use cases, scoped demo request. |
| `/car-dealer-crm-kerala` | Kerala car dealer CRM; enquiry, quote, test-drive and follow-up workflow. |
| `/real-estate-crm-lead-management-kerala` | Real estate CRM in Kerala; response ownership, property visit and follow-up workflow. |
| `/whatsapp-automation-kerala` | WhatsApp automation for Kerala businesses; templates, opt-in, human handover and scoped enquiry. |
| `/software-development` | Custom software development in Kerala; scoped build, integrations, support, links to CRM and billing. |
| `/ecommerce-website-development-kerala` | Kerala e-commerce development; catalogue, payment ownership, fulfilment and handover. |
| `/uae` | Website development for UAE small businesses; quote scope, hosting and renewals, ownership and existing UAE Malayali link. |
| `/gcc` | Web and custom software delivery for Gulf businesses; remotely delivered from Kerala, practical workflow and real examples. |
| `/uk` | White-label web development for UK agencies; agency enquiry prefill, milestones, revisions, QA and repository handover. |
| `/au` | Website development for Perth small businesses; actual CARE N CURE project scope and relevant custom software enquiry. |
| `/uae-malayali-business-website-development`, `/gcc-malayali-business-digital-solutions`, `/uk-malayali-business-website-development`, `/australia-malayali-business-website-development` | Distinct buyer needs and scoped next steps, English content with naturally written Malayalam sections. |

The 18 service/market routes were updated in place. Similar existing pages were not merged. Titles, descriptions, headings, CTAs and contextual links were updated through the existing conventions. Existing case material was used where relevant; unrelated images were not represented as customer POS/CRM screenshots. Unverified regional pricing comparisons and unsupported blanket claims were removed from the edited pages. No new public routes or dependencies were added.

## Technical and enquiry changes

- Metadata helper emits language alternates only when the caller supplies a real set; no inherited home alternates on unrelated URLs. Canonicals stay as they were. The sitemap output matches the checked-in sitemap; removed the unrelated Host directive from robots.txt while retaining crawl rules and the sitemap location.
- Root schema describes a consultation request, not a reservation. Replaced the blanket homepage timeline and scarcity claims with scope-based copy, fixed the case-study CTA target, and replaced the hardcoded Google review count with the official profile link. The homepage layout and visual system stay the same. Replaced a footer ranking superlative with a descriptive service label.
- Seasonal decoration starts after page load and idle time, honours reduced motion, and is omitted inside embedded frames. The top-level site retains the existing effect. This is a loading-path improvement, not a measured Core Web Vitals improvement. Local loopback testing no longer triggers the production-only HTTPS redirect.
- Contact, Booking and the existing diaspora form preserve the delivery endpoint. Added recognised service and UK agency context, accessible pending/error states and duplicate-submit prevention. Only an HTTP-success response with explicit provider acceptance displays success or records a conversion. Opening email or WhatsApp is a separate/manual action; booking confirmation remains separate from submitting a request.

## Files

- Route entries: `src/app/{seo-services,digital-marketing-trivandrum,local-seo-kerala,google-ads-management-kerala,pos-billing-software-kerala,car-dealer-crm-kerala,real-estate-crm-lead-management-kerala,whatsapp-automation-kerala,software-development,ecommerce-website-development-kerala,uae,gcc,uk,au,uae-malayali-business-website-development,gcc-malayali-business-digital-solutions,uk-malayali-business-website-development,australia-malayali-business-website-development}/page.tsx`
- Regional copy: `src/content/internationalRoutes.ts`, `src/content/marketDiaspora.ts`.
- Enquiries: `src/app/contact/ContactClient.tsx`, `src/app/book/BookingClient.tsx`, `src/components/seo/DiasporaEnquiryForm.tsx`, `src/lib/enquiry.ts`, `scripts/test-enquiry.mjs`.
- Shared site and technical: `src/app/layout.tsx`, `src/lib/seo.ts`, `public/robots.txt`, `src/components/Footer.tsx`, `src/components/HeroSection.tsx`, `src/components/HomeClient.tsx`, `src/components/WinterSnowDrift.tsx`.
- This implementation report.

## Verification

- **Node 20.20.2 / Next 15.3.5**: isolated production export, 201 page-generation steps and normal postbuild completed. The local Next lint worker stalled; full ESLint and TypeScript were run independently without relaxing tracked settings or rules. The export command was `npm run build -- --no-lint`; Next’s TypeScript check still ran. Full ESLint and standalone TypeScript passed. Local SWC emitted a missing-native-binary warning; compilation succeeded with the installed fallback.
- **21 rendered routes** checked: the 18 service/market routes, homepage, Contact and Booking. Expected unique titles, descriptions, Open Graph, single non-empty H1, self-canonical, parseable JSON-LD, no unresolved internal links on sampled pages, and valid prefilled contact anchors. All **193 sitemap URLs** exist in the export with matching canonical and without noindex. Robots sitemap directive correct. Strict image check: **88** unique references; none broken.
- **Forms**: Node 20 synthetic validation suite **4/4**. Chrome mocked-mode checks across Contact, Booking and diaspora used 7 intercepted submissions with no outbound delivery. Verified invalid/refused inputs and false/HTML responses never produce acceptance or a completed event. Verified accepted requests, UK/service prefill, duplicate suppression and pending booking language. Contact also passed overflow checks at 360/390/768/1366/1440px.
- **Responsive export**: 42/42 layout/prefill checks passed across 21 routes at 360 and 1440 px. A detached-iframe observer exception was reported once by the multi-frame fixture after the animation guard; the top-level Homepage had no unexpected entries during the check. The final homepage label/link refinement was verified in the rebuilt export.
- **Git**: diff whitespace check passed. Base HEAD remains `070f58d`; edits are in the existing checkout. No push or production deploy.

## Before a live release

1. Review the diff and regional/package wording with the owner. No live FormSubmit email or WhatsApp message was sent; verify real mail delivery and notifications only with permission.
2. Run the unmodified CI workflow in a release candidate when approved. Local export succeeded; no production or GitHub deployment was attempted. A quantitative Lighthouse comparison and real-user Core Web Vitals were not established.
3. For the carousel-style customer quotes and proof claims outside the edited sections, keep a dated approval/source record. No further testimonial copy was added or independently verified in this implementation.
4. After an approved release, measure the priority queries’ clicks/CTR and qualified enquiries by market. Do not count a WhatsApp click as an enquiry or treat a keyword estimate as a ranking promise. Compare equivalent windows after Google recrawls the updated pages.
