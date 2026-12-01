import React, { useEffect } from "react";
import { Building2, GraduationCap, MapPin, Rocket, ShieldCheck } from "lucide-react";

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const highlights = [
    {
      icon: ShieldCheck,
      title: "Established & Registered",
      description: "Established in March 2024 and registered under MSME, Exelixi is committed to dependable and transparent technology services.",
    },
    {
      icon: MapPin,
      title: "Serving Across India",
      description: "Our offices are in Pune and Bhubaneswar, and we serve students and businesses across India.",
    },
    {
      icon: GraduationCap,
      title: "100+ Student Placements",
      description: "Our career programs have helped more than 100 students build practical skills and secure opportunities with industry organizations.",
    },
    {
      icon: Rocket,
      title: "Technology & Automation",
      description: "We deliver software projects and practical business automation solutions in DevOps, Cloud, AI, and modern digital workflows.",
    },
  ];

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-4 py-16 md:py-24">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            About Exelixi
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Building Skills. Automating Business.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Exelixi is a technology education and solutions company helping professionals build career-ready capabilities and businesses adopt practical DevOps, Cloud, AI, and automation solutions.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-bold text-slate-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-6xl rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-600 to-blue-700 px-7 py-10 text-white md:px-10">
          <div className="flex items-start gap-4">
            <Building2 className="mt-1 h-7 w-7 shrink-0" />
            <div>
              <h2 className="text-2xl font-bold">Our purpose</h2>
              <p className="mt-3 max-w-4xl leading-7 text-blue-100">
                We bridge the gap between learning and implementation—equipping individuals with hands-on technical experience and enabling organizations to improve efficiency, reliability, and business outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
