"use client"

import type React from "react"

import { Mail, MapPin, Phone } from "lucide-react"
import { useState } from "react"
import SectionWrapper from "../hoc/SectionWrapper"
import { motion } from "framer-motion"
import { AuroraBackground } from "@/components/ui/aurora-background"

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
  
      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message. Try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong.");
    }
  };
  

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <AuroraBackground>
    <div id="contact" className="relative overflow-hidden ">

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-36 py-20">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-center text-gray-800 mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact Us
        </motion.h1>

        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="bg-white p-8 rounded-3xl shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-[#9b8a6b] focus:ring-2 focus:ring-[#d1c6a8] transition-all text-lg font-medium"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-[#9b8a6b] focus:ring-2 focus:ring-[#d1c6a8] transition-all text-lg font-medium"
                  required
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-[#9b8a6b] focus:ring-2 focus:ring-[#d1c6a8] transition-all text-lg font-medium resize-none"
                  required
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full py-5 px-8 rounded-xl bg-gradient-to-r from-[#5f5239] to-[#9b8a6b] text-white font-bold text-lg hover:from-[#4a3d2a] hover:to-[#7d6d52] transition-all shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="space-y-10 flex flex-col justify-center"
          >
            <div className="flex items-center">
              <motion.img
                src="../rc_logo_trans.png?height=60&width=60"
                alt="Rotaract Club Of SPIT"
                className="h-16 w-16 mr-4"
                whileHover={{ rotate: 10 }}
                transition={{ duration: 0.3 }}
              />
              <h2 className="text-3xl text-[#5f5239] font-bold">Rotaract Club Of SPIT</h2>
            </div>

            <div className="space-y-8 pl-2">
              <motion.div className="flex items-start group" whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
                <div className="p-4 bg-[#e8e2d1] rounded-2xl text-[#5f5239] mr-6 group-hover:bg-[#d1c6a8] transition-colors">
                  <MapPin size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Our Location</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Bhavans Campus, Old D N Nagar, Munshi Nagar, Andheri West, Mumbai, Maharashtra 400058
                  </p>
                </div>
              </motion.div>

        

              <motion.div className="flex items-start group" whileHover={{ x: 5 }} transition={{ duration: 0.3 }}>
                <div className="p-4 bg-[#e8e2d1] rounded-2xl text-[#5f5239] mr-6 group-hover:bg-[#d1c6a8] transition-colors">
                  <Mail size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Email Address</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">rotaract@spit.ac.in</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    </AuroraBackground>
  )
}

export default SectionWrapper(ContactPage, "contact")

