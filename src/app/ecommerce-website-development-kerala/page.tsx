import { pageMetadata } from "@/lib/seo";
﻿import Link from "next/link";
import CtaBand from "@/components/seo/CtaBand";
import WorkStoriesBand from "@/components/seo/WorkStoriesBand";

export const metadata = pageMetadata({
  title: "E-commerce Website Development Kerala | Online Stores",
  description: "Build an online store for your Kerala business, from catalogue and checkout to payments, delivery and inventory. See a real seller platform and request a quote.",
  path: "/ecommerce-website-development-kerala",
  keywords: "ecommerce website development Kerala, online store Kerala, e-commerce Trivandrum, shopping website Kerala, sell online Kerala",
});

export default function Page() {
  return (
    <section className="min-h-screen mt-7 bg-gradient-to-b from-white to-gray-50 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block bg-orange-100 text-orange-600 text-sm px-4 py-1 rounded-full mb-4 font-medium">
            E-commerce Website Development in Kerala
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            E-commerce Website Development in <span className="text-orange-600">Kerala</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">Tell us what you sell, how many products and variants you will launch with, and where you deliver. We’ll scope the store around your checkout, payment account, stock updates and how you handle returns.</p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link href="/contact?service=ecommerce#enquiry" className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition shadow-lg">
              Get an Online Store Estimate
            </Link>
            <Link href="https://wa.me/919400355185" target="_blank" rel="noopener noreferrer" className="border border-gray-300 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
              WhatsApp Us
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">What to Scope Before Launch</h2>
            <ul className="space-y-4 text-gray-600">
              {["Catalogue size, product variants and who provides photos", "Checkout, supported payment methods and a test order", "Local delivery, pickup, shipping regions and returns", "Stock updates, order alerts and staff access"].map((item, i) => (
                <li key={i} className="flex items-start gap-3"><span className="text-orange-600 font-bold">✔</span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">What to Confirm at Handover</h2>
            <ul className="space-y-4 text-gray-600">
              {["Which accounts are in your business’s name: domain, hosting and payment gateway", "Product and order exports, backup responsibilities and admin access", "Which setup charges, platform renewals and payment fees are separate", "Who maintains products, delivery settings and site updates after launch"].map((item, i) => (
                <li key={i} className="flex items-start gap-3"><span className="text-green-500 font-bold">✔</span>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16 bg-orange-50 border border-orange-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Related Services</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: "/ecommerce-website-cost-kerala", icon: "₹", title: "E-commerce cost in Kerala", desc: "One-time, gateway and running costs" },
              { href: "/affordable-ecommerce-website-kerala", icon: "🛒", title: "Affordable online stores", desc: "What a smaller catalogue build includes" },
              { href: "/web-development-thrissur", icon: "📍", title: "Thrissur & Chalakudy e-commerce websites", desc: "Store development and web projects for nearby retailers" },
              { href: "/restaurant-website-online-ordering-kerala", icon: "🍽️", title: "Restaurant websites", desc: "Menus, WhatsApp orders, locations" },
              { href: "/contact?service=ecommerce#enquiry", icon: "📞", title: "Get a project estimate", desc: "Bring your catalogue size, sales regions and payment needs" },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-orange-400 transition group">
                <span className="text-orange-600 font-bold text-lg">{item.icon}</span>
                <div><div className="font-semibold text-gray-800 group-hover:text-orange-600">{item.title}</div><div className="text-sm text-gray-500">{item.desc}</div></div>
              </Link>
            ))}
          </div>
        </div>

        <div className="relative bg-orange-600 text-white p-14 rounded-3xl text-center overflow-hidden">
          <h2 className="text-4xl font-bold mb-4">Published range ₹35,000–₹70,000+</h2>
          <p className="mb-8 text-orange-100 text-lg">Based in Korani, Thiruvananthapuram district · Serving Kerala · Request an estimate for your catalogue size</p>
          <Link href="/contact?service=ecommerce#enquiry" className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-full bg-white text-orange-600 shadow-md hover:shadow-lg hover:bg-gray-100 transition-all duration-300">
            Get a Project Estimate
          </Link>
        </div>
        <div className="mb-10 mt-10 bg-white p-8 rounded-2xl border border-gray-200">
          <h2 className="text-2xl font-bold mb-3">Need a small shop online, or a custom e-commerce site?</h2>
          <p className="text-gray-600 mb-4">If you need a standard seller storefront with stock and billing tools, compare our in-house Kerala Sellers platform. If you need your own branded checkout, integrations or a bespoke workflow, request a custom development estimate instead. They are different offerings with different costs and ownership terms.</p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/work/kerala-sellers" className="text-orange-700 font-semibold hover:underline">See our in-house Kerala Sellers platform →</Link>
            <Link href="/work/squeeze-berriez" className="text-orange-700 font-semibold hover:underline">See a client product catalogue and ordering project →</Link>
            <Link href="/contact?service=ecommerce#enquiry" className="rounded-full bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">Request a custom store estimate →</Link>
          </div>
        </div>
        <WorkStoriesBand
          slugs={["kerala-sellers", "squeeze-berriez"]}
          heading="Kerala e-commerce project examples"
        />
        <CtaBand whatsappText="Hi, I want an estimate for an online store" />
      </div>
    </section>
  );
}
