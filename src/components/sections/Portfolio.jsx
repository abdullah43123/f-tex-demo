// src/components/sections/Portfolio.jsx
import React from 'react';
import { Check, Square } from 'lucide-react';

const Portfolio = () => {
  const machinery = [
    { name: 'Textile Machinery', available: false },
    { name: 'Food Machinery', available: true },
    { name: 'Paper Machinery', available: true },
    { name: 'Printing Machinery', available: true },
  ];

  const equipment = [
    {
      title: 'Lab Machinery',
      description: 'Testing and quality control equipment for fabric analysis',
      applications: ['Lab testing', 'Eye strength verification', 'Fabric properties analysis'],
      modules: ['TL-3000', 'TL-3500', 'TL-5000']
    },
    {
      title: 'Dyeing Machinery',
      description: 'Advanced dyeing systems for batch and continuous processing'
    },
    {
      title: 'Finishing Machinery',
      description: 'Finishing and treatment systems for textile refinement'
    },
    {
      title: 'Heat Setting Machine',
      description: 'Protocol heat setting for fabric stabilization'
    },
    {
      title: 'Knitting/Weaving Equipment',
      description: 'Automated printing and washing machinery'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Machinery Portfolio</h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Complete industrial solutions across textile, food, paper, and printing sectors
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {machinery.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border">
              <div className="flex items-center gap-3">
                {item.available ? (
                  <Check className="text-green-500" size={20} />
                ) : (
                  <Square className="text-gray-400" size={20} />
                )}
                <span className="font-medium">{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-primary">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              
              {item.applications && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Typical applications:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {item.applications.map((app, i) => (
                      <li key={i}>{app}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {item.modules && (
                <div>
                  <h4 className="font-semibold mb-2">Example Modules:</h4>
                  <div className="flex flex-wrap gap-2">
                    {item.modules.map((module, i) => (
                      <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;