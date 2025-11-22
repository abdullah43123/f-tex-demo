// src/components/layout/Footer.jsx
import React from 'react';
import { MapPin, Phone, Mail, Download } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">F-TEX</h3>
            <p className="text-gray-300 mb-4">
              Industrial machinery solutions for maximum productivity across textile, food, paper, and printing sectors.
            </p>
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Download size={20} />
              Download Brochure
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="#process" className="text-gray-300 hover:text-white transition-colors">Process</a></li>
              <li><a href="#factory-rescue" className="text-gray-300 hover:text-white transition-colors">Factory Rescue</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Repair & Maintenance</li>
              <li>Machinery Upgrades</li>
              <li>Installation & Commissioning</li>
              <li>Spare Parts Manufacturing</li>
              <li>Factory Consultancy</li>
              <li>Turnkey Operations</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-primary" />
                <span className="text-gray-300">
                  Plot No. 6/5, Industrial Area<br />
                  Lahore, Punjab 54000<br />
                  Pakistan
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-primary" />
                <span className="text-gray-300">+86-0-3131-460</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-primary" />
                <span className="text-gray-300">info@f-tex.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 F-TEX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;