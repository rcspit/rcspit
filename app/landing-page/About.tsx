"use client";

import HeroSectionTextHover from "@/components/animata/hero/hero-section-text-hover";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { motion } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] // Cubic bezier for smooth easing
      }
    })
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -30 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        delay: 0.3
      }
    }
  };

  // Floating animation for the logo
  const floatAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut"
    }
  };

  return (
    <AuroraBackground>
    <section id="about" className=" overflow-hidden bg-gradient-to-br from-slate-50 to-[#f5f3ed] py-24 ">
      {/* Background decorative elements */}
      
      <div ref={containerRef} className="container mx-auto px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Section: About Us */}
          <div className="relative z-10">
            <motion.div
              
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-8"
            >
              
              <motion.h2 
                custom={1} 
                variants={textVariants}
                className="text-4xl font-bold leading-tight text-slate-800 md:text-5xl"
              >
                About <span className="bg-gradient-to-r from-[#7d6d52] to-[#d1c6a8] bg-clip-text text-transparent">Us</span>
              </motion.h2>
              
              <motion.p 
                custom={2} 
                variants={textVariants}
                className="text-xl leading-relaxed text-slate-600"
              >
                Rotaract club of S.P.I.T. is an institution-based Rotaract club
                belonging to Rotaract district 3141. It is sponsored by the Rotary
                Club of Mumbai Juhu. The club was chartered in 2012. We promote
                holistic development in individuals working for the betterment of
                society through impactful projects.
              </motion.p>
              
              <motion.div custom={3} variants={textVariants}>
                <button className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#5f5239] to-[#b3a884] px-8 py-3 font-medium text-white shadow-lg transition-all duration-300 hover:shadow-[#b3a884]/30 hover:shadow-xl">
                  <span className="relative z-10">Learn More</span>
                  <span className="absolute inset-0 -z-0 scale-x-0 rounded-full bg-gradient-to-r from-[#4a3d2a] to-[#9b8a6b] opacity-0 transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-100"></span>
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Section: Animated Logo */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={logoVariants}
            
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative h-72 w-72 lg:h-96 lg:w-96">
              {/* Outer spinning ring */}
              <motion.div 
                className="absolute inset-0 rounded-full bg-gradient-to-br from-[#9b8a6b] to-[#d1c6a8]"
                animate={{ 
                  rotate: 360,
                  background: [
                    "linear-gradient(to bottom right, #b3a884, #7d6d52)",
                    "linear-gradient(to bottom right, #7d6d52, #b3a884)",
                    "linear-gradient(to bottom right, #b3a884, #7d6d52)"
                  ]
                }}
                transition={{ 
                  rotate: { duration: 13, repeat: Infinity, ease: "linear" },
                  background: { duration: 5, repeat: Infinity, repeatType: "reverse" }
                }}
              >
                <svg
                  className="h-full w-full text-white"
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
                    <motion.rect
                      key={i}
                      x="48"
                      y="0"
                      width="4"
                      height="20"
                      fill="currentColor"
                      transform={`rotate(${i * 30} 50 50)`}
                      initial={{ opacity: 0.5 }}
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        height: [20, 25, 20]
                      }}
                      transition={{ 
                        duration: 2, 
                        delay: i * 0.15, 
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    />
                  ))}
                </svg>
              </motion.div>
             
              {/* Inner circle with text */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.1 }}
              >
                <div className="flex h-3/5 w-3/5 items-center justify-center rounded-full bg-white/90 shadow-2xl backdrop-blur-sm">
                  <motion.span 
                    className="bg-gradient-to-r from-[#5f5239] to-[#b3a884] bg-clip-text text-3xl font-bold text-transparent"
                    animate={{ 
                      textShadow: [
                        "0 0 5px rgba(56, 189, 248, 0)",
                        "0 0 15px rgba(56, 189, 248, 0.5)",
                        "0 0 5px rgba(56, 189, 248, 0)"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    RC-SPIT
                  </motion.span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    
    </AuroraBackground>
  );
};

export default About;
