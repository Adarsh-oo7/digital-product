"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion";
import { Send, Plus } from "lucide-react"
import Image from "next/image"
import { track } from "@/lib/analytics"
import { business, whatsappUrl } from "@/lib/business"
import { confirmEnquiry, enquiryPrefill, enquiryServiceLabel, enquiryServices } from "@/lib/enquiry"






import OfficialProfileLinks from "@/components/OfficialProfileLinks";

export default function ContactClient() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const submitting = useRef(false)
  const [service, setService] = useState("")
  const [market, setMarket] = useState("")
  const [audience, setAudience] = useState("")
  useEffect(() => {
    const prefill = () => {
      const value = enquiryPrefill(window.location.search)
      setService(value.service)
      setMarket(value.market)
      setAudience(value.audience)
    }
    prefill()
    window.addEventListener("popstate", prefill)
    return () => window.removeEventListener("popstate", prefill)
  }, [])
  const agencyEnquiry = audience === "agency"
  const serviceLabel = enquiryServiceLabel(service)
  const marketLabel = ({ uk: "UK", uae: "UAE", gcc: "GCC", au: "Australia" } as Record<string, string>)[market] ?? ""
  const locationExample = ({ uk: "e.g. London, Birmingham", uae: "e.g. Dubai, Abu Dhabi", gcc: "e.g. Riyadh, Doha", au: "e.g. Perth, Sydney" } as Record<string, string>)[market] ?? "e.g. Trivandrum, Kollam"
  const subject = agencyEnquiry ? `${marketLabel} agency partnership enquiry` : serviceLabel ? `${marketLabel ? marketLabel + " " : ""}${serviceLabel} enquiry` : "Project enquiry"
  const whatsappPrefill = agencyEnquiry
    ? `Hello, I’d like to discuss a ${marketLabel} agency project with your Kerala team.`
    : serviceLabel
      ? `Hello, I’d like to discuss ${serviceLabel.toLowerCase()}${marketLabel ? " for " + marketLabel : ""}.`
      : "Hello, I’d like to discuss a project."
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [formStarted, setFormStarted] = useState(false);
  const [mapTab, setMapTab] = useState<'google' | 'neighborhood' | 'locator'>('google');

  const markFormStart = () => {
    if (formStarted) return;
    setFormStarted(true);
    track("form_start", { form: "contact" });
    track("estimate_start", { form: "contact" });
  };

  const faqs = [
    {
      question: "How can I contact Digital Product Solutions?",
      answer:
        "Use the form on this page, WhatsApp or call +91 94003 55185, or email hello@digitalproductsolutions.in. The office is in Korani, Thiruvananthapuram, Kerala 695104.",
    },
    {
      question: "What services do you provide?",
      answer:
        "Websites, mobile apps, custom software, SEO, social media, WhatsApp automation and AI tools for Kerala businesses. Starting prices are on the pricing page.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "Most business websites go live in about 7 days. Custom apps and platforms usually take 15 to 45 days after the scope is agreed.",
    },
    {
      question: "Do you work with clients outside Kerala?",
      answer:
        "Most work is for businesses in Kerala. We also take a small number of clients outside Kerala when the scope fits.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (submitting.current || !form.reportValidity()) return
    const fields = new FormData(form)
    for (const key of ["name", "email", "message"]) {
      const value = String(fields.get(key) ?? "").trim()
      if (!value) {
        setSubmitError("Enter your name, email and a short project brief.")
        return
      }
      fields.set(key, value)
    }
    if (fields.get("_honey")) return

    submitting.current = true
    setIsSubmitting(true)
    setSubmitError("")
    try {
      await confirmEnquiry(form.action, fields)
      track("form_submit", { form: "contact" })
      setIsSubmitted(true)
    } catch {
      setSubmitError("We couldn’t confirm receipt. You can retry, or contact us by email or WhatsApp.")
    } finally {
      submitting.current = false
      setIsSubmitting(false)
    }
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="min-h-screen py-16 pt-36 px-4 relative bg-white">
        <Image
          src="/img/bgtt.jpg"
          alt="Contact background with telephone theme"
          fill
          style={{ objectFit: "cover" }}
          quality={85}
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-60" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6 text-center text-white"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contact Digital Product Solutions
          </motion.h1>
          <motion.p
            className="text-lg mb-12 text-center text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Connect with our expert team in Korani, Thiruvananthapuram district, Kerala, to transform your business with innovative web development, AI-powered solutions, and reliable website maintenance. Serving clients across Trivandrum and Kerala, we offer personalized consultations to understand your goals and deliver tailored digital solutions. Fill out our contact form, email us, or call +91 9400355185 to start your project today and achieve a strong online presence.
          </motion.p>
          <motion.div
            id="enquiry"
            className="scroll-mt-28 bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-8 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {isSubmitted ? (
              <div role="status" className="text-center text-white">
                <h2 className="text-2xl font-bold mb-4">Enquiry accepted</h2>
                <p>
                  Our form service accepted your enquiry. If you need to add details or you don’t hear back, email the team directly.
                </p>
                <p className="mt-4">
                  To write directly, email{" "}
                  <a href="mailto:hello@digitalproductsolutions.in" className="underline hover:text-blue-300">
                    hello@digitalproductsolutions.in
                  </a>
                  .
                </p>
              </div>
            ) : (
              <>
                <motion.h2
                  className="text-2xl font-bold mb-6 text-white"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {agencyEnquiry ? `Discuss a ${marketLabel} agency project` : marketLabel ? `Request a ${marketLabel} project estimate` : "Request a project estimate"}
                </motion.h2>
                {serviceLabel && <p className="mb-3 text-sm text-gray-200">Selected service: {serviceLabel}. You can change it below.</p>}
                {agencyEnquiry && <p className="mb-3 text-sm text-gray-200">Send the scope, deadline and any white-label or handover requirements to our Kerala team.</p>}
                <div className="mb-6 flex flex-wrap gap-3 text-sm font-semibold text-white">
                  <a className="underline" href={`mailto:hello@digitalproductsolutions.in?subject=${encodeURIComponent(subject)}`}>Open email draft</a>
                  <a className="underline" href={whatsappUrl(whatsappPrefill)}>Open WhatsApp chat</a>
                </div>
                <p className="mb-6 text-sm text-gray-200">Email and WhatsApp open a draft or chat. You send it yourself.</p>
                <form
                  action={`https://formsubmit.co/ajax/${business.emailLeads}`}
                  method="POST"
                  onSubmit={handleFormSubmit}
                  onFocusCapture={markFormStart}
                  className="space-y-6"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-300"
                      placeholder="Enter your full name"
                      aria-required="true"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-300"
                      placeholder="Enter your email address"
                      aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium mb-2 text-white">
                      Service needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                    >
                      <option value="" className="text-gray-800">Select a service</option>
                      {Object.entries(enquiryServices).map(([value, label]) => (
                        <option key={value} value={value} className="text-gray-800">{label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="location" className="block text-sm font-medium mb-2 text-white">
                      Town, city or region
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-300"
                      placeholder={locationExample}
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium mb-2 text-white">
                      Budget range in INR (optional)
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                      defaultValue=""
                    >
                      <option value="" className="text-gray-800">Not sure yet</option>
                      <option value="under-10k" className="text-gray-800">Under ₹10,000</option>
                      <option value="10-25k" className="text-gray-800">₹10,000–₹25,000</option>
                      <option value="25-50k" className="text-gray-800">₹25,000–₹50,000</option>
                      <option value="50k-plus" className="text-gray-800">₹50,000+</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full px-3 py-2 bg-white bg-opacity-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-300"
                      placeholder="Tell us about your project or inquiry"
                      aria-required="true"
                    ></textarea>
                  </div>
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <input type="hidden" name="_subject" value={subject} />
                  {market && <input type="hidden" name="market" value={market} />}
                  {agencyEnquiry && <input type="hidden" name="enquiry_type" value={`${marketLabel} agency partnership`} />}
                  {submitError && <p role="alert" className="text-sm font-semibold text-red-100">{submitError}</p>}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center disabled:cursor-wait disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending…" : "Get a Project Estimate"}
                    <Send className="ml-2 h-5 w-5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
          <motion.div
            className="mt-8 text-center text-gray-300"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="mb-4">
              Prefer direct communication? Reach our Korani, Thiruvananthapuram team at:
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:hello@digitalproductsolutions.in"
                className="underline hover:text-blue-400"
              >
                hello@digitalproductsolutions.in
              </a>
            </p>
            <p>
              Phone:{" "}
              <a
                href="tel:+919400355185"
                className="underline hover:text-blue-400"
                onClick={() => track("phone_click", { location: "contact" })}
              >
                +91 9400355185
              </a>
            </p>
            <p className="mt-4">
              Visit us: Korani, Thiruvananthapuram, Kerala 695104
            </p>
            <section className="mt-6 mb-4">
              <h2 className="mb-3 text-lg font-semibold text-white">Find us online</h2>
              <OfficialProfileLinks />
            </section>
            <p className="mt-2">
              We’re dedicated to empowering businesses in Kerala with innovative digital solutions, from responsive websites to advanced AI integrations.
            </p>
          </motion.div>
          <motion.div
            className="mt-20 max-w-4xl mx-auto px-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-center text-white mb-12">
              Frequently Asked Questions
            </h3>

            <div className="space-y-5">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden transition hover:border-blue-500"
                  >
                    {/* Question */}
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between text-left p-6"
                    >
                      <h4 className="text-lg font-semibold text-white">
                        {faq.question}
                      </h4>

                      <motion.div
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-blue-400"
                      >
                        <Plus size={22} />
                      </motion.div>
                    </button>

                    {/* Answer stays in the HTML so it can be read when closed. */}
                    <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <div className="w-full mt-10 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl bg-slate-900">
            <div className="p-4 bg-slate-800/80 border-b border-gray-700 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Google Maps Experience</span>
                  <div className="inline-flex rounded-lg bg-slate-900/90 p-0.5 border border-slate-700">
                    <button
                      type="button"
                      onClick={() => setMapTab('google')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                        mapTab === 'google'
                          ? 'bg-blue-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      📍 Live Office Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapTab('neighborhood')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                        mapTab === 'neighborhood'
                          ? 'bg-blue-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      🧭 Neighborhood Discovery
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapTab('locator')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                        mapTab === 'locator'
                          ? 'bg-blue-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      🏢 Store Locator
                    </button>
                  </div>
                </div>
                <p className="text-sm font-semibold text-white">Digital Product Solutions · NH 66, Korani, Trivandrum</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={
                    mapTab === 'neighborhood'
                      ? "https://storage.googleapis.com/maps-solutions-9d8930bxka/neighborhood-discovery/o2bf/neighborhood-discovery.html"
                      : mapTab === 'locator'
                      ? "/locator.html"
                      : business.mapsUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition shadow"
                >
                  {mapTab === 'neighborhood'
                    ? "Full Screen Discovery ↗"
                    : mapTab === 'locator'
                    ? "Full Screen Locator ↗"
                    : "Open Full Map ↗"}
                </a>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-white text-xs font-medium transition"
                >
                  Google Listing ↗
                </a>
              </div>
            </div>
            {mapTab === 'google' && (
              <iframe
                src="https://maps.google.com/maps?q=Digital+Product+Solutions,+NH+66,+Korani,+Thiruvananthapuram&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="520"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="Digital Product Solutions Office Map"
              ></iframe>
            )}
            {mapTab === 'neighborhood' && (
              <iframe
                src="https://storage.googleapis.com/maps-solutions-9d8930bxka/neighborhood-discovery/o2bf/neighborhood-discovery.html"
                width="100%"
                height="520"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full"
                title="Digital Product Solutions Neighborhood Discovery"
              ></iframe>
            )}
            {mapTab === 'locator' && (
              <iframe
                src="/locator.html"
                width="100%"
                height="520"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="Digital Product Solutions Store Locator"
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </>
  )
}