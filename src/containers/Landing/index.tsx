import React from "react";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

const Landing: React.FC = () => {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <Hero />
      <Features />
      <HowItWorks />
      <div id="success">
        <Testimonials />
      </div>
      <CTA />
      <Footer />
    </main>
  );
};

export default Landing;
