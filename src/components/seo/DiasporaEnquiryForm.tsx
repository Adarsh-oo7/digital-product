"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { business } from "@/lib/business";
import { confirmEnquiry, enquiryServices } from "@/lib/enquiry";

const budgets = [
  "Below ₹35,000",
  "₹35,000–₹75,000",
  "₹75,000–₹1,50,000",
  "₹1,50,000–₹3,00,000",
  "₹3,00,000–₹6,00,000",
  "Above ₹6,00,000",
  "Not sure; need guidance",
];

export default function DiasporaEnquiryForm({
  path,
  pageTitle,
  countries,
  service = "website",
}: {
  path: string;
  pageTitle: string;
  countries?: string[];
  service?: "website" | "crm";
}) {
  const [started, setStarted] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (inFlight.current || !form.reportValidity()) return;
    const body = new FormData(form);
    for (const key of ["name", "business_name", "country", "business_type", "contact_detail", "problem"]) {
      const value = String(body.get(key) ?? "").trim();
      if (!value) {
        setError("Please complete the required fields.");
        return;
      }
      body.set(key, value);
    }
    const detail = String(body.get("contact_detail"));
    if (body.get("contact_method") === "Email" ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(detail) : !/^\+?[0-9 ()-]{7,24}$/.test(detail) || detail.replace(/\D/g, "").length < 7) {
      setError("Enter a valid email address or a phone number with your country code for the contact method you selected.");
      return;
    }
    if (body.get("_honey")) return;
    inFlight.current = true;
    setSubmitting(true);
    setError("");
    try {
      await confirmEnquiry(form.action, body);
      track("submit_consultation_form", { page: path });
      setSent(true);
    } catch {
      setError("We couldn’t confirm receipt. You can retry or email hello@digitalproductsolutions.in.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <section id="consultation" className="mt-16 rounded-3xl border border-green-100 bg-green-50 p-8 md:p-10">
        <p role="status" className="text-sm font-semibold uppercase tracking-wide text-green-700">Enquiry accepted</p>
        <h2 className="mt-2 text-3xl font-bold text-gray-900">Estimate request accepted</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-gray-700">
          Our form service accepted your request. If you need to add details, email or message the Kerala team directly.
        </p>
        <ol className="mt-6 space-y-3 text-gray-700">
          <li>1. Check the inbox you typed, including spam, for the reply.</li>
          <li>2. If you need to add a file or a correction, email hello@digitalproductsolutions.in.</li>
          <li>3. Or message the same request on WhatsApp.</li>
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="mailto:hello@digitalproductsolutions.in" className="rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white">
            Open email draft
          </a>
          <a href={`https://wa.me/${business.whatsapp}`} className="rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-900">
            Open WhatsApp chat
          </a>
        </div>
        <p className="mt-3 text-sm text-gray-600">Email and WhatsApp open a draft or chat; send it yourself.</p>
      </section>
    );
  }

  return (
    <section id="consultation" className="mt-16 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg md:p-8">
      <h2 className="text-2xl font-bold text-gray-900">Request an estimate</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Tell us the country, the service and a budget range. The written estimate confirms the price. You can also email hello@digitalproductsolutions.in directly. The form itself still goes to the existing enquiry inbox.
      </p>
      <form
        action={`https://formsubmit.co/ajax/${business.emailLeads}`}
        method="POST"
        className="mt-6 grid gap-4 md:grid-cols-2"
        onFocus={() => {
          if (!started) {
            setStarted(true);
            track("form_start", { page: path });
          }
        }}
        onSubmit={submit}
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_subject" value={`Diaspora enquiry: ${pageTitle}`} />
        <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <input type="hidden" name="landing_page" value={path} />
        <Field label="Name" name="name" required />
        <Field label="Business name" name="business_name" required />
        {countries ? (
          <label className="block text-sm font-medium text-gray-800">
            Country
            <select name="country" required defaultValue={countries.length === 1 ? countries[0] : ""} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2">
              {countries.length > 1 && <option value="" disabled>Select a country</option>}
              {countries.map((country) => <option key={country} value={country}>{country}</option>)}
              <option value="Other">Other</option>
            </select>
          </label>
        ) : <Field label="Country" name="country" required />}
        <Field label="City or region" name="city" />
        <Field label="Business type" name="business_type" required />
        <label className="block text-sm font-medium text-gray-800">
          Existing or new business
          <select name="business_stage" className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" defaultValue="new">
            <option value="new">New business</option>
            <option value="existing">Existing business</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-800">
          Required service
          <select name="service" required className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" defaultValue={service}>
            {Object.entries(enquiryServices).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <Field label="Current website URL, if you have one" name="website_url" type="url" />
        <Field label="Expected launch date" name="launch_date" />
        <label className="block text-sm font-medium text-gray-800">
          Approximate budget in INR
          <select name="budget_inr" required className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" defaultValue={budgets[6]}>
            {budgets.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-800">
          Preferred contact
          <select name="contact_method" className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" defaultValue="WhatsApp">
            <option>WhatsApp</option>
            <option>Email</option>
            <option>Phone</option>
          </select>
        </label>
        <Field label="Email address or phone number with country code" name="contact_detail" required />
        <label className="block text-sm font-medium text-gray-800 md:col-span-2">
          Main business problem
          <textarea name="problem" required rows={4} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" />
        </label>
        <label className="flex items-start gap-2 text-sm text-gray-600 md:col-span-2">
          <input type="checkbox" name="consent" value="yes" required className="mt-1" />
          <span>
            I agree to be contacted about this enquiry. Read the{" "}
            <Link href="/privacy-policy" className="text-blue-600 hover:underline">privacy policy</Link>.
          </span>
        </label>
        {error && <p role="alert" className="text-sm font-semibold text-red-700 md:col-span-2">{error}</p>}
        <button type="submit" disabled={submitting} aria-busy={submitting} className="rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white md:col-span-2 md:w-fit">
          {submitting ? "Sending…" : "Request estimate"}
        </button>
      </form>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-gray-800">
      {label}
      <input type={type} name={name} required={required} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2" />
    </label>
  );
}
