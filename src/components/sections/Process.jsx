// src/components/sections/Process.jsx
import React from 'react';
import { Search, Palette, Factory, Wrench, Settings, Users } from 'lucide-react';
import ProjectForm from '../forms/ProjectForm';

const Process = () => {
  const steps = [
    {
      icon: <Search size={32} />,
      title: "Site Survey",
      description: "We assess your current setup and requirements"
    },
    {
      icon: <Palette size={32} />,
      title: "Design & Proposal",
      description: "Custom solutions designed for your needs"
    },
    {
      icon: <Factory size={32} />,
      title: "Manufacture",
      description: "Precision manufacturing of machinery"
    },
    {
      icon: <Wrench size={32} />,
      title: "Installation",
      description: "Professional installation and setup"
    },
    {
      icon: <Settings size={32} />,
      title: "Commissioning",
      description: "Full setup and performance verification"
    },
    {
      icon: <Users size={32} />,
      title: "Training",
      description: "Operator and maintenance staff training"
    }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Custom Build Process</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From your initial inquiry to full factory operation, we handle every step with precision and expertise.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-primary mb-4 flex justify-center">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Project Form Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Tell Us About Your Project</h3>
              <p className="text-gray-600">
                Let's start transforming your production facility today
              </p>
            </div>
            <ProjectForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;