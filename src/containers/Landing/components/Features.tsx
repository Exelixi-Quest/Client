import React from "react";
import { BrainCircuit, CloudCog, GitBranch, ArrowUpRight, GraduationCap } from "lucide-react";

export const Features: React.FC = () => {
  const businessModes = [
    {
      icon: GraduationCap,
      title: "Launch a technology career",
      description: "Build practical skills in DevOps, Cloud and AI through guided learning, real projects and professional mentorship.",
      highlights: ["Career-focused learning", "Real-world projects", "Mentorship & interview preparation"],
      link: "/join",
      linkText: "Explore career programs",
    },
    {
      icon: GitBranch,
      title: "Support for DevOps & AI",
      description: "Accelerate reliable software delivery and integrate practical AI solutions through expert-led DevOps, cloud and automation support.",
      highlights: ["CI/CD and delivery automation", "Cloud and Kubernetes support", "AI implementation and monitoring"],
      link: "/devops-ai-support",
      linkText: "Discuss DevOps / AI support",
    },
    {
      icon: BrainCircuit,
      title: "Automate your workflow with AI",
      description: "Reduce repetitive work and improve business efficiency with custom AI solutions and practical workflow automation.",
      highlights: ["Process automation", "AI assistants & integrations", "Custom business solutions"],
      link: "/automate-business",
      linkText: "Share automation requirements",
    },
  ];

  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            What Exelixi does
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            Three ways to move forward with technology.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Supporting career growth, dependable software delivery and intelligent business automation.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {businessModes.map(({ icon: Icon, title, description, highlights, link, linkText }, index) => (
            <article
              key={title}
              id={index === 0 ? "career-programs" : index === 1 ? "devops-cicd" : "ai-automation"}
              className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
              <ul className="mt-6 space-y-3">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <a
                href={link}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
              >
                {linkText}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          ))}
        </div>

        <div id="about" className="mt-16 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-7 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">About Exelixi</p>
              <h3 className="text-2xl font-bold text-slate-950 md:text-3xl">Practical expertise, from learning to implementation.</h3>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                Established in March 2024 and registered under MSME, Exelixi is a technology education and solutions company with offices in Pune and Bhubaneswar. We serve students and businesses across India, having helped 100+ students build career-ready skills and secure opportunities while delivering technology projects and business automation solutions.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-5 py-4 text-slate-800">
              <CloudCog className="h-6 w-6 text-blue-600" />
              <div><p className="font-semibold">DevOps • Cloud • AI</p><p className="text-sm text-slate-500">Modern technology expertise</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};