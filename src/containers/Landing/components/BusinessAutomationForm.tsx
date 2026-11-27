import React, { useEffect, useState } from "react";
import { Building2, CheckCircle2, Mail, Phone, User, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { submitToGoogleSheets } from "../../../utils/googleSheets";

export const BusinessAutomationForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitToGoogleSheets(
        import.meta.env.VITE_GOOGLE_BUSINESS_FORM_URL,
        {
          enquiryType: "Business Enquiry",
          name: formData.get("name")?.toString() || "",
          company: formData.get("company")?.toString() || "",
          email: formData.get("email")?.toString() || "",
          phone: formData.get("phone")?.toString() || "",
          process: formData.get("process")?.toString() || "",
          systems: formData.get("systems")?.toString() || "",
          outcome: formData.get("outcome")?.toString() || "",
          budget: formData.get("budget")?.toString() || "",
        }
      );
      form.reset();
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [submitted, navigate]);

  if (submitted) {
    return (
      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-slate-50 px-4 py-16">
        <div className="relative max-w-lg rounded-3xl border border-blue-100 bg-white p-10 text-center shadow-sm">
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Close and return to homepage"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
          <CheckCircle2 className="mx-auto h-14 w-14 text-blue-600" />
          <h1 className="mt-6 text-3xl font-bold text-slate-950">Thank you for your interest!</h1>
          <p className="mt-4 leading-7 text-slate-600">
            Our team will reach out to you shortly.
          </p>
        </div>
      </section>
    );
  }

  const inputClass = "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Business automation</p>
          <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">Tell us what you want to automate.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">Share your current process, challenges and expected outcome. We will recommend a practical AI or technology solution.</p>
        </div>

        <form onSubmit={submitForm} className="grid gap-6 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm md:p-10">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700"><span className="flex items-center gap-2"><User className="h-4 w-4 text-blue-600" />Your name</span><input required name="name" className={inputClass} placeholder="Full name" /></label>
            <label className="text-sm font-semibold text-slate-700"><span className="flex items-center gap-2"><Building2 className="h-4 w-4 text-blue-600" />Company name</span><input required name="company" className={inputClass} placeholder="Company or organization" /></label>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700"><span className="flex items-center gap-2"><Mail className="h-4 w-4 text-blue-600" />Work email</span><input required type="email" name="email" className={inputClass} placeholder="you@company.com" /></label>
            <label className="text-sm font-semibold text-slate-700"><span className="flex items-center gap-2"><Phone className="h-4 w-4 text-blue-600" />Phone number</span><input required type="tel" inputMode="tel" pattern="[0-9]{10}" maxLength={10} name="phone" className={inputClass} placeholder="9876543210" /></label>
          </div>
          <label className="text-sm font-semibold text-slate-700">What process do you want to automate?<textarea required name="process" rows={4} className={inputClass} placeholder="Describe the repetitive or manual process..." /></label>
          <label className="text-sm font-semibold text-slate-700">What tools or systems are currently used?<textarea required name="systems" rows={3} className={inputClass} placeholder="For example: Excel, CRM, WhatsApp, ERP, website, cloud services..." /></label>
          <label className="text-sm font-semibold text-slate-700">Expected outcome<textarea required name="outcome" rows={3} className={inputClass} placeholder="What should improve after automation?" /></label>
          <label className="text-sm font-semibold text-slate-700">Estimated budget<select required name="budget" className={inputClass}><option value="">Select a budget range</option><option>Under ₹1 lakh</option><option>₹1–5 lakh</option><option>₹5–15 lakh</option><option>Above ₹15 lakh</option><option>Need consultation</option></select></label>
          <button type="submit" className="rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit business requirements"}
          </button>
          {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
        </form>
      </div>
    </section>
  );
};
