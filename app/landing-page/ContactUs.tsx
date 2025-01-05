/* eslint-disable @next/next/no-img-element */
"use client";

import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full px-4 py-24 sm:px-6 lg:px-36">
      <h1 className="text-[56px] font-medium text-center text-gray-800 mb-16">Contact Us</h1>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-400 transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-400 transition-colors"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-400 transition-colors resize-none"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-blue-700 to-blue-400 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Send
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
            <div className="flex justify-start items-center">
                <img src="../images/rc_logo_trans.png" alt="Rotaract Club Of SPIT" className="size-12 mr-2" />
                <h2 className="text-2xl text-blue-400 font-medium">Rotaract Club Of SPIT</h2>
            </div>
          
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="text-2xl text-gray-800 mb-4 mx-4"><MapPin /></div>
              <p className="text-gray-600 leading-relaxed">
                Bhavans Campus, Old D N Nagar, Munshi Nagar, Andheri West, Mumbai, Maharashtra 400058
              </p>
            </div>
            
            <div className="flex items-center ">
              <div className="text-2xl text-gray-800 mx-4"><Phone /></div>
              <p className="text-gray-600 leading-relaxed">
                9876543210
              </p>
            </div>

            <div className="flex items-center ">
              <div className="text-2xl text-gray-800 mx-4"><Mail /></div>
              <p className="text-gray-600 leading-relaxed">
                rotaract@spit.ac.in
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

