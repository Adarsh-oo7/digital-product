"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, FileUp, Loader2 } from "lucide-react";

const ENDPOINT = "https://crm-api.digitalproductsolutions.in/api/careers/apply/";
const ROLE = "full-stack-development-intern";
const MAX_PDF_BYTES = 5 * 1024 * 1024;

type Field = "full_name" | "email" | "phone" | "education" | "preferred_mode" | "available_from" | "skills" | "portfolio_url" | "resume" | "consent";
type Errors = Partial<Record<Field, string>>;
const fieldMessages: Record<Field, string> = {
  full_name: "Enter your full name.",
  email: "Enter a valid email address.",
  phone: "Check the phone number.",
  education: "Please shorten the education or current study details.",
  preferred_mode: "Choose hybrid, remote or either.",
  available_from: "Enter a valid earliest available start date.",
  skills: "Please shorten your skills and experience summary.",
  portfolio_url: "Enter a valid HTTPS portfolio, GitHub or LinkedIn URL.",
  resume: "Choose a valid PDF CV, up to 5 MB.",
  consent: "Please confirm that you agree to recruitment-related processing.",
};
const inputClass = "mt-1.5 block w-full min-w-0 rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-base text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/25";

export default function CareerApplicationForm() {
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const active = useRef(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // A clean document is needed because third-party scripts from a previous
    // client-side route may remain active. Never mount inputs until this check.
    if (
      document.documentElement.dataset.dpsMarketingTools === "loaded" ||
      document.querySelector('script[src*="googletagmanager.com"], script[data-bot-id], script#google-analytics')
    ) {
      window.location.reload();
      return;
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (success || notice || Object.keys(errors).length) resultRef.current?.focus();
  }, [success, notice, errors]);

  function clearField(field: Field) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function fieldProps(field: Field) {
    return {
      id: `career-${field}`,
      name: field,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `career-${field}-error` : undefined,
      onChange: () => clearField(field),
    };
  }

  function errorText(field: Field) {
    return errors[field] ? <p id={`career-${field}-error`} className="mt-1.5 text-sm font-medium text-red-700">{errors[field]}</p> : null;
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current) return;
    active.current = true;
    setPending(true);
    setNotice("");
    setErrors({});
    const form = event.currentTarget;
    const provided = new FormData(form);
    const fullName = String(provided.get("full_name") ?? "").trim();
    const email = String(provided.get("email") ?? "").trim();
    const phone = String(provided.get("phone") ?? "").trim();
    const education = String(provided.get("education") ?? "").trim();
    const preferredMode = String(provided.get("preferred_mode") ?? "").trim();
    const availableFrom = String(provided.get("available_from") ?? "").trim();
    const skills = String(provided.get("skills") ?? "").trim();
    const portfolio = String(provided.get("portfolio_url") ?? "").trim();
    const resume = provided.get("resume");
    const consent = provided.get("consent") === "true";
    const honeypot = String(provided.get("website") ?? "");
    const problems: Errors = {};
    try {
      if (!fullName || fullName.length > 120) problems.full_name = fieldMessages.full_name;
      if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.email = fieldMessages.email;
      if (phone && (phone.length > 40 || !/^[+\d ()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) problems.phone = fieldMessages.phone;
      if (education.length > 200) problems.education = fieldMessages.education;
      if (preferredMode && !["hybrid", "remote", "either"].includes(preferredMode)) problems.preferred_mode = fieldMessages.preferred_mode;
      if (availableFrom) {
        const date = new Date(availableFrom + "T00:00:00Z");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(availableFrom) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== availableFrom) {
          problems.available_from = fieldMessages.available_from;
        }
      }
      if (skills.length > 2000) problems.skills = fieldMessages.skills;
      if (portfolio) {
        try {
          const parsed = new URL(portfolio);
          if (portfolio.length > 500 || parsed.protocol !== "https:" || parsed.username || parsed.password || !parsed.hostname.includes(".")) throw new Error();
        } catch { problems.portfolio_url = fieldMessages.portfolio_url; }
      }
      if (!consent) problems.consent = fieldMessages.consent;
      if (!(resume instanceof File) || resume.size === 0 || resume.size > MAX_PDF_BYTES || !/\.pdf$/i.test(resume.name) || (resume.type && resume.type !== "application/pdf")) {
        problems.resume = fieldMessages.resume;
      } else {
        const signature = new TextDecoder().decode(await resume.slice(0, 5).arrayBuffer());
        if (signature !== "%PDF-") problems.resume = fieldMessages.resume;
      }
      if (Object.keys(problems).length) {
        setErrors(problems);
        return;
      }
      if (honeypot) {
        setNotice("We could not submit this application. Please reload and try again.");
        return;
      }

      const data = new FormData();
      data.set("full_name", fullName);
      data.set("email", email);
      data.set("role", ROLE);
      data.set("consent", "true");
      data.set("website", "");
      if (phone) data.set("phone", phone);
      if (education) data.set("education", education);
      if (preferredMode) data.set("preferred_mode", preferredMode);
      if (availableFrom) data.set("available_from", availableFrom);
      if (skills) data.set("skills", skills);
      if (portfolio) data.set("portfolio_url", portfolio);
      if (resume instanceof File) data.set("resume", resume);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 30000);
      try {
        const response = await fetch(ENDPOINT, {
          method: "POST",
          body: data,
          credentials: "omit",
          cache: "no-store",
          referrerPolicy: "no-referrer",
          signal: controller.signal,
        });
        if (response.status === 201) {
          form.reset();
          setSuccess(true);
          return;
        }
        if (response.status === 400 || response.status === 422) {
          const payload: unknown = await response.json().catch(() => null);
          if (payload && typeof payload === "object") {
            const record = payload as Record<string, unknown>;
            const source = record.errors && typeof record.errors === "object" ? record.errors as Record<string, unknown> : record;
            const safeErrors: Errors = {};
            (Object.keys(fieldMessages) as Field[]).forEach((key) => {
              if (Object.prototype.hasOwnProperty.call(source, key)) safeErrors[key] = fieldMessages[key];
            });
            if (Object.keys(safeErrors).length) {
              setErrors(safeErrors);
              return;
            }
          }
          setNotice("We could not accept the application. Please check your details and PDF, then try again.");
        } else if (response.status === 413) {
          setErrors({ resume: fieldMessages.resume });
        } else if (response.status === 429) {
          setNotice("Too many attempts. Please wait and try again later.");
        } else if (response.status === 409) {
          setNotice("An application may already have been received. Please contact our team if you need to confirm or update it.");
        } else {
          setNotice("We could not confirm receipt. Please try later or contact our team before resubmitting.");
        }
      } catch {
        setNotice("We could not confirm receipt. Check your internet connection and contact our team if you are unsure whether to resubmit.");
      } finally {
        window.clearTimeout(timeout);
      }
    } catch {
      setNotice("We could not read the CV. Please choose the PDF again.");
    } finally {
      active.current = false;
      setPending(false);
    }
  }

  if (!ready) return <div className="rounded-xl border border-gray-200 p-4 text-sm text-gray-700" role="status">Loading application form. <noscript>Enable JavaScript to submit your CV securely.</noscript></div>;

  if (success) return (
    <div ref={resultRef} tabIndex={-1} role="status" className="self-start rounded-2xl border border-emerald-200 bg-emerald-50 p-6 focus:outline-none">
      <CheckCircle2 aria-hidden="true" className="mb-3 h-10 w-10 text-emerald-700" />
      <h3 className="mb-2 text-xl font-bold text-emerald-900">Application received.</h3>
      <p className="leading-relaxed text-emerald-900">Thank you for applying. Our recruitment team will review your application and contact you if there is a suitable next step.</p>
    </div>
  );

  return (
    <form onSubmit={submitForm} method="post" encType="multipart/form-data" action={ENDPOINT} noValidate aria-busy={pending} className="min-w-0 space-y-5 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-6">
      {(notice || Object.keys(errors).length > 0) && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 focus:outline-none">
          <p className="font-semibold">{notice || "Please correct the highlighted fields."}</p>
          {Object.keys(errors).length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5">{(Object.keys(errors) as Field[]).map((field) => <li key={field}><a className="!text-red-800 underline" href={`#career-${field}`}>{errors[field]}</a></li>)}</ul>}
        </div>
      )}
      <fieldset disabled={pending} className="min-w-0 space-y-5 disabled:opacity-70">
        <legend className="mb-1 text-lg font-semibold text-gray-900">Full-Stack Development Intern</legend>
        <p className="text-sm text-gray-600">Fields marked * are required.</p>
        <input type="hidden" name="role" value={ROLE} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="career-full_name" className="text-sm font-semibold text-gray-800">Full name *</label><input {...fieldProps("full_name")} className={inputClass} type="text" autoComplete="name" maxLength={120} required />{errorText("full_name")}</div>
          <div><label htmlFor="career-email" className="text-sm font-semibold text-gray-800">Email address *</label><input {...fieldProps("email")} className={inputClass} type="email" autoComplete="email" maxLength={254} required />{errorText("email")}</div>
          <div><label htmlFor="career-phone" className="text-sm font-semibold text-gray-800">Phone (optional)</label><input {...fieldProps("phone")} className={inputClass} type="tel" autoComplete="tel" maxLength={40} />{errorText("phone")}</div>
          <div><label htmlFor="career-portfolio_url" className="text-sm font-semibold text-gray-800">Portfolio link (optional)</label><input {...fieldProps("portfolio_url")} className={inputClass} type="url" maxLength={500} placeholder="https://github.com/…" autoComplete="off" />{errorText("portfolio_url")}</div>
        </div>
        <div><label htmlFor="career-education" className="text-sm font-semibold text-gray-800">Education or current study (optional)</label><input {...fieldProps("education")} className={inputClass} type="text" maxLength={200} placeholder="Current qualification or course" autoComplete="off" />{errorText("education")}</div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="career-preferred_mode" className="text-sm font-semibold text-gray-800">Preferred working mode (optional)</label><select {...fieldProps("preferred_mode")} className={inputClass} defaultValue=""><option value="">Select a preference</option><option value="hybrid">Hybrid</option><option value="remote">Remote</option><option value="either">Either</option></select>{errorText("preferred_mode")}</div>
          <div><label htmlFor="career-available_from" className="text-sm font-semibold text-gray-800">Earliest available start (optional)</label><input {...fieldProps("available_from")} className={inputClass} type="date" />{errorText("available_from")}</div>
        </div>
        <div><label htmlFor="career-skills" className="text-sm font-semibold text-gray-800">Skills or relevant projects (optional)</label><textarea {...fieldProps("skills")} className={inputClass + " resize-y"} maxLength={2000} rows={4} placeholder="Tell us what you have learned, built or tested." />{errorText("skills")}</div>
        <div>
          <label htmlFor="career-resume" className="flex items-center gap-2 text-sm font-semibold text-gray-800"><FileUp aria-hidden="true" className="h-5 w-5 text-blue-700" /> Upload CV (PDF) *</label>
          <input {...fieldProps("resume")} aria-describedby={errors.resume ? "career-resume-hint career-resume-error" : "career-resume-hint"} className={inputClass + " file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-blue-800"} type="file" accept=".pdf,application/pdf" required />
          <p id="career-resume-hint" className="mt-2 text-xs text-gray-600">PDF only, maximum 5 MB. Include only recruitment-related information.</p>
          {errorText("resume")}
        </div>
        <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"><label htmlFor="career-website">Leave this field empty</label><input type="text" id="career-website" name="website" autoComplete="off" tabIndex={-1} /></div>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-gray-800">
            <input {...fieldProps("consent")} type="checkbox" value="true" required className="mt-1 h-5 w-5 shrink-0 accent-blue-700 focus-visible:ring-2 focus-visible:ring-blue-700/50" />
            <span>I agree that Digital Product Solutions may process my contact information, application details and CV to review this application, contact me and manage recruitment. I have read the <a href="/privacy-policy#recruitment" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-800 underline">recruitment privacy notice (opens in a new tab)</a>. *</span>
          </label>
          {errorText("consent")}
        </div>
        <button type="submit" disabled={pending} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 disabled:cursor-wait disabled:bg-blue-500">
          {pending && <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />}{pending ? "Submitting application…" : "Submit application"}
        </button>
      </fieldset>
      <p className="text-xs leading-relaxed text-gray-600">Your application will be sent directly to DPS for recruitment review. Please do not send your CV through the website chatbot or public channels.</p>
    </form>
  );
}
