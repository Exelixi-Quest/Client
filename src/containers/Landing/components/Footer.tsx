import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-blue-100 bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h3 className="text-xl font-bold text-slate-950">EXELIXI</h3>
            <p className="mt-4 max-w-sm leading-7 text-slate-600">
              Exelixi empowers professionals through practical technology education
              and helps businesses accelerate growth through DevOps, Cloud, AI, and
              intelligent automation solutions.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">
              Explore
            </h4>
            <div className="flex flex-col gap-3 text-sm text-slate-600">
              <Link
                className="hover:text-blue-700"
                to="/join"
              >
                Career programs
              </Link>
              <Link className="hover:text-blue-700" to="/devops-ai-support">
                DevOps &amp; AI support
              </Link>
              <Link className="hover:text-blue-700" to="/automate-business">
                AI &amp; business automation
              </Link>
              <Link className="hover:text-blue-700" to="/about">
                About us
              </Link>
              <Link className="hover:text-blue-700" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/exelixi-technology/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Exelixi on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/exelixi_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Exelixi on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <a
                href="tel:+919373206069"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-700"
              >
                <Phone className="h-4 w-4" /> +91 93732 06069
              </a>
              <a
                href="tel:+917504121506"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-700"
              >
                <Phone className="h-4 w-4" /> +91 75041 21506
              </a>
            </div>
            <Link
              to="/company-contact"
              className="mt-5 inline-block text-sm font-semibold text-blue-700"
            >
              Discuss a project →
            </Link>
          </div>
        </div>
        <div className="mt-10 border-t border-blue-100 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Exelixi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};