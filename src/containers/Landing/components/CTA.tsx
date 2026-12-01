import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const CTA: React.FC = () => {
  return (
    <section id="contact" className="bg-slate-50 px-4 pb-20 pt-10">
      <div className="container mx-auto rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-14 text-center text-white shadow-xl shadow-blue-100 md:px-12 md:py-16">
        <h2 className="text-3xl font-bold md:text-5xl">
          Ready to take the next step?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
          Start building your technology career or automate your business with
          practical AI solutions.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/join"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-blue-700"
          >
            Build your career{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/automate-business"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-blue-700"
          >
            Automate your business with AI{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/devops-ai-support"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-blue-700"
          >
            Get DevOps &amp; AI support
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};