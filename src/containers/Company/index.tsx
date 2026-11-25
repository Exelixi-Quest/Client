import React from "react";
import { CompanyHero } from "./components/CompanyHero";
import { CompanyServices } from "./components/CompanyServices";
import { CompanyBenefits } from "./components/CompanyBenefits";
import { Testimonials } from "../Landing/components/Testimonials";
import { CTA } from "../Landing/components/CTA";
import { Footer } from "../Landing/components/Footer";
import { CompanyROI } from "./components/CompanyROI";

const Company: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <CompanyHero />
      <CompanyServices />
      <CompanyBenefits />
      <CompanyROI />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default Company;
