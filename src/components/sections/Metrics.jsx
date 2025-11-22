// src/components/sections/Metrics.jsx
import React from 'react';
import { metricsData } from '../../data/demoData';
import { ArrowRight } from 'lucide-react';

const Metrics = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Transform Your Factory Performance</h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Proven results across multiple performance indicators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {metricsData.map((metric, index) => (
            <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-green-400">
                {metric.value}
              </div>
              <div className="text-lg font-semibold mb-2">{metric.label}</div>
              <div className="text-blue-200 text-sm">{metric.description}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Factory?</h3>
            <p className="text-blue-200 mb-6 text-lg">
              Schedule a consultation with our experts to discuss your specific needs and potential partnership.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
                Start Conversation <ArrowRight size={20} />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                Investment & Partnership Opportunities
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;