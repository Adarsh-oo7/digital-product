# Digital Product Solutions

Official public website of [Digital Product Solutions](https://www.digitalproductsolutions.in/), a software development agency based in Thiruvananthapuram, Kerala, India. The site presents its services, portfolio, real implementation case studies, and business enquiry workflows.

- [Explore development, automation and SEO services](https://www.digitalproductsolutions.in/services)
- [Browse the project portfolio](https://www.digitalproductsolutions.in/portfolio)

## Selected implementation case studies

These projects are separate applications and websites, not components of this repository. Read the public case studies for implementation context and live product links:

- [Kerala Sellers — in-house multi-vendor e-commerce SaaS](https://www.digitalproductsolutions.in/work/kerala-sellers): seller storefronts, product management, inventory and billing.
- [KPSC Master — in-house bilingual education SaaS](https://www.digitalproductsolutions.in/work/kpsc-master): Kerala PSC preparation, practice questions, mock exams and syllabus organization.
- [Care N Cure — Perth home care website](https://www.digitalproductsolutions.in/work/care-n-cure-australia): service discovery and enquiry journeys for a home nursing and support provider.

## Stack

- Next.js App Router, React, TypeScript and Tailwind CSS
- Static export with GitHub Pages hosting
- Automated sitemap and image-reference checks after the production build

## Local development

Use Node.js 20, as configured in GitHub Actions.

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site. Pages are organized under `src/app`, reusable components under `src/components`, and shared content under `src/content`.

## Validation and deployment

```bash
npm run build
node scripts/test-enquiry.mjs
```

The build produces the static `out/` directory and runs sitemap and image checks. The test command validates enquiry helpers without sending a real enquiry. The production GitHub Pages workflow runs on pushes to `master`; preview and review changes before updating that branch. Do not commit environment secrets or credentials.
