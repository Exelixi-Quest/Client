import React from "react";

export const CompanyROI: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-12 border border-gray-800">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Results That Matter</h2>
            <p className="text-gray-300 text-lg">
              Companies partnering with us experience measurable improvements in their operations
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">40%</div>
              <p className="text-gray-400">Faster Hiring</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-400 mb-2">2-4</div>
              <p className="text-gray-400">Weeks Time-to-Productivity</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">30%</div>
              <p className="text-gray-400">Cost Savings on Recruitment</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">95%</div>
              <p className="text-gray-400">Retention Rate</p>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gray-900 rounded-lg p-8 border border-gray-800">
          <h3 className="text-2xl font-bold mb-6">Our Services Cover</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold mb-3 text-purple-400">Cloud Platforms</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>✓ AWS Solutions</li>
                <li>✓ Azure Cloud</li>
                <li>✓ Google Cloud Platform</li>
                <li>✓ Kubernetes</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-purple-400">DevOps Expertise</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>✓ CI/CD Pipelines</li>
                <li>✓ Infrastructure as Code</li>
                <li>✓ Container Orchestration</li>
                <li>✓ Monitoring & Logging</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-purple-400">Engagement Models</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>✓ Full-Time Placement</li>
                <li>✓ Contract Resources</li>
                <li>✓ Project-Based Teams</li>
                <li>✓ Consulting Services</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
