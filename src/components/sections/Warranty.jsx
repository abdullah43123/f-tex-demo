// src/components/sections/Warranty.jsx
import React from 'react';
import { Shield, Clock, Settings, Wrench } from 'lucide-react';

const Warranty = () => {
  const warrantyItems = [
    {
      icon: <Shield size={32} />,
      title: "Equipment Warranty",
      items: [
        "Standard: 12 months parts & labor",
        "Extended options: Up to 5 years available",
        "Covers manufacturing defects",
        "Excludes wear and tear"
      ]
    },
    {
      icon: <Settings size={32} />,
      title: "Commissioning Guarantee",
      items: [
        "Machine brought to full production within 30 days",
        "If not successful, no cost to you",
        "All operators training included",
        "Performance documentation provided"
      ]
    },
    {
      icon: <Clock size={32} />,
      title: "24/7 Support",
      items: [
        "Emergency hotline available round-the-clock",
        "No extra costs for emergency response",
        "Remote troubleshooting and guidance",
        "Spare parts expedited shipping"
      ]
    },
    {
      icon: <Wrench size={32} />,
      title: "After-Sales Service",
      items: [
        "Preventive maintenance programs",
        "Scheduled equipment inspections",
        "Performance optimization services",
        "Spare parts availability guaranteed for 10 years"
      ]
    }
  ];

  const commitments = [
    {
      title: "Quality Assurance",
      description: "Every machine undergoes rigorous testing before dispatch. We perform 100% quality checks on all components and assemblies to ensure they meet international standards."
    },
    {
      title: "Technical Support",
      description: "Our team of experienced engineers is available to assist with troubleshooting, optimization, and maintenance. We provide comprehensive documentation and training for all operators and maintenance staff."
    },
    {
      title: "Spare Parts Availability",
      description: "We maintain an extensive inventory of spare parts for all our machinery. Standard parts are shipped within 5-10 days, and critical components are often available within 48 hours."
    },
    {
      title: "Continuous Improvement",
      description: "We continuously work on improving our machinery and services based on customer feedback and technological advancements to ensure you always get the best solutions."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Warranty & Guarantees</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We stand behind every machine we build with comprehensive protection and support.
          </p>
        </div>

        {/* Warranty Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {warrantyItems.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-primary">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
              <ul className="space-y-2">
                {item.items.map((listItem, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2 text-gray-600">
                    <span className="text-primary mt-1">•</span>
                    {listItem}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Our Commitment */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">Our Commitment to You</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commitments.map((commitment, index) => (
              <div key={index} className="text-center">
                <h4 className="text-xl font-bold mb-4 text-primary">{commitment.title}</h4>
                <p className="text-gray-600 leading-relaxed">{commitment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Warranty;