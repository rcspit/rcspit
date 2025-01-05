"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../hoc/SectionWrapper";

const About = () => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 max-w-[1280px]">
      <div className="grid gap-8 md:grid-cols-2 items-center">
        {/* Left Section: About Us */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 max-w-xl"
        >
          <h2 className="text-4xl font-bold text-gray-800">
            About <span className="text-cyan-400">Us</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Rotaract club of S.P.I.T. is an institution-based Rotaract club
            belonging to Rotaract district 3141. It is sponsored by the Rotary
            Club of Mumbai Juhu. The club was chartered in 2012. We promote
            holistic development in individuals working for the betterment of
            society through impactful projects.
          </p>
        </motion.div>

        {/* Right Section: Spinning Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            <div 
              className="absolute inset-0 rounded-full animate-spin-slow bg-gradient-to-br from-cyan-400 to-blue-500"
              style={{ animationDuration: '12s' }}
            >
              <svg
                className="w-full h-full text-white"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M50 100c27.614 0 50-22.386 50-50S77.614 0 50 0 0 22.386 0 50s22.386 50 50 50zm0-10c22.091 0 40-17.909 40-40S72.091 10 50 10 10 27.909 10 50s17.909 40 40 40z"
                  fill="currentColor"
                />
                {Array.from({ length: 12 }).map((_, i) => (
                  <rect
                    key={i}
                    x="48"
                    y="0"
                    width="4"
                    height="20"
                    fill="currentColor"
                    transform={`rotate(${i * 30} 50 50)`}
                  />
                ))}
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">RC-SPIT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SectionWrapper(About, 'about');


