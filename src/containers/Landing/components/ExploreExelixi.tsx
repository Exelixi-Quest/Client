import React from "react";
import { ArrowRight, BrainCircuit, GitBranch, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export const ExploreExelixi: React.FC = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16 md:py-24">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Explore Exelixi
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            What would you like to do?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Choose your goal and tell us what you need. Our team will help you take the next step.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          <Link
            to="/join"
            className="group rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 md:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-white/15 group-hover:text-white">
              <GraduationCap className="h-7 w-7" />
            </div>
            <h2 className="mt-8 text-2xl font-bold text-slate-950 transition-colors group-hover:text-white md:text-3xl">
              Build my career
            </h2>
            <p className="mt-4 leading-7 text-slate-600 transition-colors group-hover:text-blue-100">
              I want to build skills and find opportunities in DevOps, Cloud or AI.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors group-hover:text-white">
              Continue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to="/automate-business"
            className="group rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 md:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-white/15 group-hover:text-white">
              <BrainCircuit className="h-7 w-7" />
            </div>
            <h2 className="mt-8 text-2xl font-bold text-slate-950 transition-colors group-hover:text-white md:text-3xl">
              Automate your business with AI
            </h2>
            <p className="mt-4 leading-7 text-slate-600 transition-colors group-hover:text-blue-100">
              I want to automate processes, improve efficiency or build an AI solution.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors group-hover:text-white">
              Share requirements <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to="/devops-ai-support"
            className="group rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200 md:p-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-white/15 group-hover:text-white">
              <GitBranch className="h-7 w-7" />
            </div>
            <h2 className="mt-8 text-2xl font-bold text-slate-950 transition-colors group-hover:text-white md:text-3xl">
              Support for DevOps &amp; AI
            </h2>
            <p className="mt-4 leading-7 text-slate-600 transition-colors group-hover:text-blue-100">
              I need expert support for CI/CD, cloud infrastructure, DevOps delivery or AI implementation.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 transition-colors group-hover:text-white">
              Discuss support <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
