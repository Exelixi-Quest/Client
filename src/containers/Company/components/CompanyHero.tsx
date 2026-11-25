import React from "react";
import { Link } from "react-router-dom";

export const CompanyHero: React.FC = () => {
  return (
    <section className="pt-16 pb-16 md:pt-40 md:pb-24 bg-cover bg-[url('https://assets-global.website-files.com/65159e844f8f08a72cefa2aa/65159e844f8f08a72cefa419_footer%20bg%20latest.svg')] bg-[left_40%_top_20%] md:bg-auto md:bg-[left_65%_top_15%] bg-no-repeat">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold max-w-5xl mx-auto leading-tight">
          Access Vetted Talent Pool{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fee3b2] to-[#fdbec9]">
            Ready to Scale
          </span>{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Your Operations
          </span>
        </h1>
        <p className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto">
          Connect with pre-trained DevOps engineers and Cloud specialists 
          who understand your technical needs. Fill critical roles faster with candidates 
          vetted through real-world projects.
        </p>
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center items-center">
          <p className="text-lg">Reduce Hiring Time</p>
          <span className="hidden md:inline text-gray-500">•</span>
          <p className="text-lg">Access Industry-Ready Talent</p>
        </div>
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center items-center">
          <Link to="/company-contact">
            <div className="el-hero-button">
              <div className="el-hero-button-text">Schedule Demo</div>
              <div className="colored-button-gradient-layer"> </div>
              <div className="colored-button-border-layer"></div>
              <div></div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
