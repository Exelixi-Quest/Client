import React, { useEffect, useState } from "react";
import { Building2, CheckCircle2, Mail, Phone, User, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { submitToGoogleSheets } from "../../../utils/googleSheets";

export const DevOpsAISupportForm: React.FC = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitToGoogleSheets(
        import.meta.env.VITE_GOOGLE_DEVOPS_AI_SUPPORT_FORM_URL,
        {
          enquiryType: "DevOps & AI Support Enquiry",
          name: formData.get("name")?.toString() || "",
          company: formData.get("company")?.toString() || "",
          email: formData.get("email")?.toString() || "",
          phone: formData.get("phone")?.toString() || "",
          supportType: formData.get("supportType")?.toString() || "",
          requirement: formData.get("requirement")?.toString() || "",
          currentEnvironment: formData.get("currentEnvironment")?.toString() || "",
          timeline: formData.get("timeline")?.toString() || "",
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
    if (!submitted) return;
    const timer = window.setTimeout(() => navigate("/"), 3000);
    return () => window.clearTimeout(timer);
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
          <p className="mt-4 leading-7 text-slate-600">Our team will reach out to you shortly.</p>
        </div>
      </section>
    );
  }

  const inputClass = "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Professional support</p>
          <h1 className="text-4xl font-bold text-slate-950 md:text-5xl">Discuss your DevOps or AI support requirements.</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">Tell us how you would like Exelixi to support your technology operations, delivery pipeline or AI initiatives.</p>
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

          <label className="text-sm font-semibold text-slate-700">Support required<select required name="supportType" className={inputClass}><option value="">Select support type</option><option>DevOps implementation</option><option>CI/CD pipeline support</option><option>Cloud and Kubernetes support</option><option>Monitoring and release automation</option><option>AI implementation</option><option>DevOps and AI combined support</option></select></label>
          <label className="text-sm font-semibold text-slate-700">Project requirement<textarea required name="requirement" rows={4} className={inputClass} placeholder="Describe the challenge or requirement you want Exelixi to support..." /></label>
          <label className="text-sm font-semibold text-slate-700">Current environment<textarea required name="currentEnvironment" rows={3} className={inputClass} placeholder="Share your existing tools, cloud platform, applications or infrastructure..." /></label>
          <label className="text-sm font-semibold text-slate-700">Expected timeline<select required name="timeline" className={inputClass}><option value="">Select timeline</option><option>Immediately</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Exploratory discussion</option></select></label>

          <button type="submit" disabled={submitting} className="rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? "Submitting..." : "Submit support requirement"}
          </button>
          {error && <p className="text-center text-sm text-red-600">{error}</p>}
        </form>
      </div>
    </section>
  );
};
