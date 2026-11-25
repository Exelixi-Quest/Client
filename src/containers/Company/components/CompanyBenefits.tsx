import React from "react";
import { CheckCircle2 } from "lucide-react";

export const CompanyBenefits: React.FC = () => {
  const benefits = [
    {
      title: "Pre-Vetted Talent",
      description: "All candidates have completed hands-on training and passed practical assessments."
    },
    {
      title: "Reduced Time-to-Productivity",
      description: "Candidates join with real-world project experience and industry best practices."
    },
    {
      title: "Cost-Effective Solutions",
      description: "Flexible engagement models - full-time, contract, or project-based roles."
    },
    {
      title: "Expert Consulting",
      description: "Access our senior architects for strategic cloud and DevOps planning."
    },
    {
      title: "Ongoing Support",
      description: "We ensure successful onboarding and provide continuous technical support."
    },
    {
      title: "Scalable Resources",
      description: "Quickly scale your team up or down based on project requirements."
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Partner With Exelixi?</h2>
          <p className="text-gray-400 text-lg">
            We bridge the gap between your talent needs and industry expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
