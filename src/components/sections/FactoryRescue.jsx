// src/components/sections/FactoryRescue.jsx
import React from 'react';
import { CheckCircle, Users, Target, Clock } from 'lucide-react';

const FactoryRescue = () => {
  const problems = [
    "Low and inconsistent orders from buyers",
    "Unskilled or inadequate labor force",
    "Frequent machine breakdowns affecting production",
    "Acute cash flow and working capital challenges",
    "Poor management and unclear processes",
    "Outdated machinery and inefficient production methods"
  ];

  const benefits = [
    {
      icon: <Users size={32} />,
      title: "Expert Team",
      description: "General Manager, Dyeing Master, all production staff, and operational oversight"
    },
    {
      icon: <Target size={32} />,
      title: "Guaranteed Targets",
      description: "We guarantee minimum production targets and efficiency improvements"
    },
    {
      icon: <Clock size={32} />,
      title: "Flexible Terms",
      description: "Contract duration 1-5 years with profit-sharing model"
    }
  ];

  return (
    <section id="factory-rescue" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Factory Rescue & Turnkey Operation</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let us transform your struggling factory into a profitable, efficient operation
          </p>
        </div>

        {/* Problems Section */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center text-red-800">
            Why Factory Owners Hand Us Their Operations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((problem, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg">
                <div className="text-red-500 mt-1">
                  <CheckCircle size={20} />
                </div>
                <span className="text-gray-700">{problem}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Turnkey Model */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-bold mb-6">Our Turnkey Model</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-3 text-primary">How It Works</h4>
                <p className="text-gray-600 mb-4">
                  We take over complete factory operations. Our experienced team runs your factory while you receive guaranteed production targets and shared profits.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold mb-3 text-primary">Our Team Provides</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• General Manager & production oversight</li>
                  <li>• Dyeing Master & technical staff</li>
                  <li>• All production staff and skilled labor</li>
                  <li>• Procurement expertise and quality control</li>
                  <li>• Maintenance and operational oversight</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold mb-3 text-primary">Contract Terms</h4>
                <p className="text-gray-600">
                  Flexible contract duration (1-5 years) with profit-sharing model. We guarantee minimum production targets and efficiency improvements.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
            <h4 className="text-2xl font-bold mb-6 text-center">Benefits</h4>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="text-primary mb-3 flex justify-center">
                    {benefit.icon}
                  </div>
                  <h5 className="font-semibold text-lg mb-2">{benefit.title}</h5>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FactoryRescue;