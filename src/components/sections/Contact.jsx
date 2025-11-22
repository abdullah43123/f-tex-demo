// src/components/sections/Contact.jsx
import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import ContactForm from '../forms/ContactForm';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Phone size={24} />,
      title: "Phone",
      value: "+86-0-3131-460",
      action: "Call Now",
      href: "tel:+8603131460"
    },
    {
      icon: <MessageCircle size={24} />,
      title: "WhatsApp",
      value: "+85-300-136407",
      action: "Send Message",
      href: "https://wa.me/85300136407"
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "info@f-tex.com",
      action: "Send Email",
      href: "mailto:info@f-tex.com"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contact us today for quotes, consultations or partnership discussions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="space-y-6 mb-8">
              {contactMethods.map((method, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-primary">
                      {method.icon}
                    </div>
                    <div>
                      <div className="font-semibold">{method.title}</div>
                      <div className="text-gray-600">{method.value}</div>
                    </div>
                  </div>
                  <a 
                    href={method.href}
                    className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    {method.action}
                  </a>
                </div>
              ))}
            </div>

            {/* Office Address */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg mb-2">Our Office</h4>
                  <address className="text-gray-600 not-italic">
                    F-TEX Industrial Solutions<br />
                    Plot No. 6/5, Industrial Area<br />
                    Lahore, Punjab 54000<br />
                    Pakistan
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-xl p-6 md:p-8">
            <h3 className="text-2xl font-bold mb-6">Contact Form</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;