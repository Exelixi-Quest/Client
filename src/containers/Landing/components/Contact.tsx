import React, { useEffect } from "react";
import { Instagram, Linkedin, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16 md:py-24">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Contact Exelixi
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Let’s start a conversation
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Connect with us for career programs, business automation, DevOps and AI support.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Phone className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-slate-950">Call or WhatsApp</h2>
            <div className="mt-4 flex flex-col gap-3">
              <a href="tel:+919373206069" className="font-semibold text-blue-700 hover:text-blue-800">+91 93732 06069</a>
              <a href="tel:+917504121506" className="font-semibold text-blue-700 hover:text-blue-800">+91 75041 21506</a>
              <a
                href="https://wa.me/919373206069?text=Hi%20Exelixi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 font-semibold text-white"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>
          </article>

          <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-slate-950">Our offices</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Exelixi operates from Pune and Bhubaneswar and supports students and businesses across India.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <p className="font-semibold text-slate-800">Pune, Maharashtra</p>
              <p className="font-semibold text-slate-800">Bhubaneswar, Odisha</p>
            </div>
          </article>

          <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Linkedin className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-slate-950">Professional network</h2>
            <a
              href="https://www.linkedin.com/company/exelixi-technology/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800"
            >
              <Linkedin className="h-4 w-4" /> Exelixi on LinkedIn
            </a>
          </article>

          <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Instagram className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-xl font-bold text-slate-950">Follow Exelixi</h2>
            <a
              href="https://www.instagram.com/exelixi_tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800"
            >
              <Instagram className="h-4 w-4" /> @exelixi_tech
            </a>
          </article>
        </div>

        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-blue-100 bg-white p-7 text-center shadow-sm md:p-10">
          <Mail className="mx-auto h-8 w-8 text-blue-600" />
          <h2 className="mt-4 text-2xl font-bold text-slate-950">Choose how we can help</h2>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/join" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Career enquiry</Link>
            <Link to="/automate-business" className="rounded-lg border border-blue-200 px-5 py-3 font-semibold text-blue-700 hover:border-blue-600">Business automation</Link>
            <Link to="/devops-ai-support" className="rounded-lg border border-blue-200 px-5 py-3 font-semibold text-blue-700 hover:border-blue-600">DevOps / AI support</Link>
          </div>
        </div>
      </div>
    </main>
  );
};
