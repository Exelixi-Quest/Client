import React, { useState, useEffect } from "react";
import {
  Calendar,
  Phone,
  Mail,
  User,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  X,
} from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { submitToGoogleSheets } from "../../../utils/googleSheets";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object({
  firstName: Yup.string().required("Name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  dateOfBirth: Yup.date().required("Date of birth is required"),
  profile: Yup.string().required("Please select what you are looking for"),
  mobileNumber: Yup.string()
    .trim()
    .matches(/^\d{10}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  workExperience: Yup.string().required("Requirement is required"),
  education: Yup.string().required("Education details are required"),
});

export const JoiningForm: React.FC = () => {
  const navigate = useNavigate();
  const [modalMessage, setModalMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCloseModal = () => {
    setModalMessage(null);
  };

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      dateOfBirth: "",
      profile: "",
      mobileNumber: "",
      workExperience: "",
      education: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setSubmitting(true);
      try {
        await submitToGoogleSheets(
          import.meta.env.VITE_GOOGLE_CANDIDATE_FORM_URL,
          { enquiryType: "Candidate Enquiry", ...values }
        );
        formik.resetForm();
        setSubmitted(true);
      } catch (err) {
        setModalMessage(
          "Submission failed: " +
            (err instanceof Error ? err.message : "An error occurred")
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
          <CheckCircle2 className="mx-auto h-14 w-14 text-blue-600" strokeWidth={2.5} />
          <h1 className="mt-6 text-3xl font-bold text-slate-950">
            Thank you for your interest!
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Our team will reach out to you shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-slate-50">
      {/* Modal for messages */}
      {modalMessage && (
        <div className="fixed inset-0 z-999 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg shadow-xl border border-blue-100">
            <p className="text-slate-900 text-lg">{modalMessage}</p>
            <div className="flex justify-center">
              <button
                onClick={handleCloseModal}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-950">
              Join{" "}
              <span className="text-blue-600">EXELIXI</span>{" "}
              Today
            </h2>
            <p className="text-slate-600 text-lg">
              Start your journey towards a successful tech career
            </p>
          </div>

          <form
            onSubmit={formik.handleSubmit}
            className="space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-blue-100 shadow-sm"
          >
            {/* Name Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-600 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Name
                </label>
                <input
                  type="text"
                  {...formik.getFieldProps("firstName")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.firstName && formik.errors.firstName
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                  placeholder="Enter your name"
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.firstName}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-600 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Last Name
                </label>
                <input
                  type="text"
                  {...formik.getFieldProps("lastName")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.lastName && formik.errors.lastName
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                  placeholder="Enter your last name"
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.lastName}
                  </div>
                )}
              </div>
            </div>

            {/* Email and DOB */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-600 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" /> Email Address
                </label>
                <input
                  type="email"
                  {...formik.getFieldProps("email")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.email && formik.errors.email
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                  placeholder="Enter your email address"
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.email}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-600 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" /> Date of Birth
                </label>
                <input
                  type="date"
                  {...formik.getFieldProps("dateOfBirth")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.dateOfBirth && formik.errors.dateOfBirth
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                />
                {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.dateOfBirth}
                  </div>
                )}
              </div>
            </div>

            {/* Career interest and Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-slate-600">
                  Select what you are looking for
                </label>
                <select
                  {...formik.getFieldProps("profile")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.profile && formik.errors.profile
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                >
                  <option value="">Select a career</option>
                  <option value="devops">Career in DevOps</option>
                  <option value="cloud">Career in Cloud</option>
                  <option value="ai">Career in AI</option>
                  <option value="consulting">
                    Career mentoring and consulting
                  </option>
                </select>
                {formik.touched.profile && formik.errors.profile && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.profile}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-600 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  Mobile Number
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  {...formik.getFieldProps("mobileNumber")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.mobileNumber && formik.errors.mobileNumber
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                  placeholder="9876543210"
                />
                {formik.touched.mobileNumber && formik.errors.mobileNumber && (
                  <div className="text-red-500 text-sm mt-1">
                    {formik.errors.mobileNumber}
                  </div>
                )}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <label className="text-sm text-slate-600 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                Education
              </label>
              <textarea
                {...formik.getFieldProps("education")}
                className={`w-full px-4 py-2.5 bg-white border ${
                  formik.touched.education && formik.errors.education
                    ? "border-red-500"
                    : "border-blue-200"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 h-24`}
                placeholder="Tell us about your educational background..."
              />
              {formik.touched.education && formik.errors.education && (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.education}
                </div>
              )}
            </div>

            {/* Requirement */}
            <div className="space-y-2">
              <label className="text-sm text-slate-600 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" />
                Requirement
              </label>
              <textarea
                {...formik.getFieldProps("workExperience")}
                className={`w-full px-4 py-2.5 bg-white border ${
                  formik.touched.workExperience && formik.errors.workExperience
                    ? "border-red-500"
                    : "border-blue-200"
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 h-24`}
                placeholder="Tell us what type of career or opportunity you are looking for..."
              />
              {formik.touched.workExperience && formik.errors.workExperience && (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.workExperience}
                </div>
              )}
            </div>

            <button
              type="submit"
              className={`w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors`}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Career Requirement"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
