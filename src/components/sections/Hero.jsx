// src/components/sections/Hero.jsx
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Industrial Machinery Solutions for Maximum Productivity
          </h1>
          <p className="text-xl mb-8 opacity-90">
            From textile to food processing, we design, manufacture, and install custom machinery that scales with your business. Expert setup or complete factory operation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-700 text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100  hover:text-blue-700 transition-colors flex items-center gap-2">
              Get a Question <ArrowRight size={20} />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors flex items-center gap-2">
              Book Consultation <Play size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">25+</div>
              <div className="text-blue-200">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">60+</div>
              <div className="text-blue-200">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">Service Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;