import React from "react";

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Two ways to grow
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Choose the path that fits your goal.
          </h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-slate-50 p-8">
            <p className="text-sm font-semibold text-blue-600">Build a career</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-950">
              From learning to employment
            </h3>
            <div className="mt-8 space-y-7">
              {(
                [
                  ["01", "Choose your track", "Select DevOps, Cloud or AI based on your goals."],
                  ["02", "Build real skills", "Learn through guided projects, mentorship and practice."],
                  ["03", "Prepare for opportunity", "Improve your portfolio, profile and interview readiness."]
                ] as [string, string, string][]
              ).map(([number, title, description]) => (
                <div key={number} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-sm font-bold text-blue-600">
                    {number}
                  </span>
                  <div>
                    <h4 className="font-semibold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-8">
            <p className="text-sm font-semibold text-blue-600">Deliver a project</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-950">
              From requirement to reliable delivery
            </h3>
            <div className="mt-8 space-y-7">
              {(
                [
                  ["01", "Share the challenge", "Tell us what you want to build or improve."],
                  ["02", "Plan the solution", "We define scope, architecture and clear milestones."],
                  ["03", "Execute with confidence", "Work with a focused team and track measurable progress."]
                ] as [string, string, string][]
              ).map(([number, title, description]) => (
                <div key={number} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-sm font-bold text-blue-600">
                    {number}
                  </span>
                  <div>
                    <h4 className="font-semibold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};