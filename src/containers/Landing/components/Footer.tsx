import React from "react";
import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-blue-100 bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <h3 className="text-xl font-bold text-slate-950">EXELIXI</h3>
            <p className="mt-4 max-w-sm leading-7 text-slate-600">
              Practical technology education and consulting for careers in DevOps,
              Cloud and AI.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">
              Explore
            </h4>
            <div className="flex flex-col gap-3 text-sm text-slate-600">
              <a
                className="hover:text-blue-700"
                href="#career-programs"
              >
                Career programs
              </a>
              <a
                className="hover:text-blue-700"
                href="#devops-cicd"
              >
                DevOps &amp; CI/CD
              </a>
              <a
                className="hover:text-blue-700"
                href="#ai-automation"
              >
                AI automation
              </a>
              <a
                className="hover:text-blue-700"
                href="#about"
              >
                About us
              </a>
              <a
                className="hover:text-blue-700"
                href="#contact"
              >
                Contact us
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-800">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/exelixi-technology/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Exelixi on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-100 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                <Linkedin className="h-4 w-4" />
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