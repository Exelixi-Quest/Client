import React from "react";
import { Cloud, Zap, Users, BarChart3 } from "lucide-react";

export const CompanyServices: React.FC = () => {
  const services = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure Consulting",
      description:
        "Expert guidance on cloud architecture, migration strategies, and optimization. We help enterprises leverage AWS, Azure, and GCP for maximum efficiency.",
    },
    {
      icon: Zap,
      title: "DevOps Solutions & Implementation",
      description:
        "End-to-end DevOps transformation including CI/CD pipelines, containerization, infrastructure automation, and monitoring systems.",
    },
    {
      icon: Users,
      title: "Dedicated Talent Placement",
      description:
        "Access to our network of certified DevOps engineers and Cloud Platform Engineers. Full-time, contract, or project-based engagement options.",
    },
    {
      icon: BarChart3,
      title: "Performance Optimization",
      description:
        "Improve system performance, reduce infrastructure costs, and enhance security posture with our optimization consulting services.",
    },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Enterprise Solutions Tailored for You
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From consulting to talent placement, we provide comprehensive solutions 
            for your cloud and DevOps needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-lg border border-gray-800 hover:border-gray-700 transition-all hover:shadow-lg"
              >
                <Icon className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
