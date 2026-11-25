import React, { useState, useEffect } from "react";
import {
  Calendar,
  Phone,
  Mail,
  User,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useApi } from "../../../hooks/useApi";
import { API_ENDPOINTS } from "../../../utils/apiEndpoints";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const validationSchema = Yup.object({
  firstName: Yup.string().required("Name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  dateOfBirth: Yup.date().required("Date of birth is required"),
  profile: Yup.string().required("Please select what you are looking for"),
  mobileNumber: Yup.string().required("Mobile number is required"),
  workExperience: Yup.string().required("Requirement is required"),
  education: Yup.string().required("Education details are required"),
});

interface RegisterResponse {
  userId: string;
  message: string;
}

// Modal component
const Modal: React.FC<{ message: string; onClose: () => void }> = ({
  message,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-xl border border-blue-100">
        <p className="text-slate-900 text-lg">{message}</p>
        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const JoiningForm: React.FC = () => {
  const { postData, error, success, loading } = useApi<RegisterResponse>();
  const [modalMessage, setModalMessage] = useState<string | null>(null);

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
      try {
        await postData(API_ENDPOINTS.USER.JOIN, values);
      } catch (err) {
        setModalMessage(
          "Registration failed: " +
            (err instanceof Error ? err.message : "An error occurred")
        ); // Show modal with error message
      }
    },
  });

  useEffect(() => {
    if (success) {
      setModalMessage("Registration successful!"); // Show modal with success message
    }
    if (error) {
      setModalMessage("Registration failed: " + (error || "An error occurred")); // Show modal with error message
    }
  }, [success, error]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="py-20 bg-slate-50">
      {/* Modal for messages */}
      {modalMessage && (
        <Modal message={modalMessage} onClose={handleCloseModal} />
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
                  {...formik.getFieldProps("mobileNumber")}
                  className={`w-full px-4 py-2.5 bg-white border ${
                    formik.touched.mobileNumber && formik.errors.mobileNumber
                      ? "border-red-500"
                      : "border-blue-200"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900`}
                  placeholder="Enter your mobile number"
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
              className={`w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Career Requirement"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
