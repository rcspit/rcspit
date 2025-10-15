"use client"

import type React from "react"
import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"
import { motion } from "framer-motion"

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Facebook size={24} />, href: "#", label: "Facebook" },
    { icon: <Instagram size={24} />, href: "#", label: "Instagram" },
    { icon: <Twitter size={24} />, href: "#", label: "Twitter" },
    { icon: <Linkedin size={24} />, href: "#", label: "LinkedIn" },
  ]

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" },
  ]

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <footer className="bg-gradient-to-r from-[#f5f3ed] via-[#e8e2d1] to-[#f5f3ed] text-[#2a2117]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* About Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold">Rotaract Club of SPIT</h3>
            <p className="text-base leading-relaxed">
              Empowering youth, serving communities, and fostering leadership since 2012.
            </p>

            {/* Social Media Links */}
            <div className="flex space-x-5 pt-2">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="p-3 bg-white rounded-full text-[#5f5239] hover:text-[#3a2f1f] hover:bg-[#f5f3ed] transition-colors shadow-sm"
                  aria-label={social.label}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="md:ml-8">
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <Link
                    href={link.href}
                    className="text-lg font-medium hover:text-[#5f5239] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-bold mb-6">Contact Us</h4>
            <address className="not-italic text-lg space-y-3 font-medium">
              <p>Bhavans Campus, Old D N Nagar,</p>
              <p>Munshi Nagar, Andheri West,</p>
              <p>Mumbai, Maharashtra 400058</p>
              <p className="mt-4">
                <a
                  href="mailto:rotaractspit2021@gmail.com"
                  className="text-[#5f5239] hover:text-[#3a2f1f] hover:underline transition-colors"
                >
                  rotaract@spit.ac.in
                </a>
              </p>
            </address>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-xl font-bold mb-6">Join Us</h4>
            <p className="text-lg">Drop your mail to become our member and contribute to our social cause events.</p>
            <div className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="px-5 py-4 rounded-xl border-2 border-[#e8e2d1] focus:outline-none focus:border-[#9b8a6b] focus:ring-2 focus:ring-[#d1c6a8] transition-all text-lg"
              />
              <motion.button
                className="px-5 py-4 bg-[#5f5239] text-white font-bold rounded-xl hover:bg-[#4a3d2a] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="mt-16 pt-8 border-t border-[#d1c6a8] text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-lg font-medium">&copy; {currentYear} Rotaract Club of SPIT. All rights reserved.</p>
        </motion.div>
        {/* Acknowledgment */}
        <motion.div
          className="mt-12 text-center text-base font-medium text-[#4a3d2a]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p>
            Powered by <span className="font-semibold">Vivek Gangwani</span> &{" "}
            <span className="font-semibold">Mansi Dhamne</span> | Co-Powered by{" "}
            <span className="font-semibold">Mahir Shah</span>,{" "}
            <span className="font-semibold">Tanay Kinariwala</span>,{" "}
            <span className="font-semibold">Parth Palekar</span>
          </p>
        </motion.div>

      </div>
    </footer>
  )
}

export default Footer
