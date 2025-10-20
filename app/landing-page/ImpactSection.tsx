"use client"

import type React from "react"

import { useRef } from "react"
import { motion, useInView, type Variants } from "framer-motion"
import { AuroraBackground } from "@/components/ui/aurora-background"

const impactData = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-notebook-text"
      >
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M9.5 8h5" />
        <path d="M9.5 12H16" />
        <path d="M9.5 16H14" />
      </svg>
    ),
    title: "Projects Completed",
    value: 15,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-heart-pulse"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </svg>
    ),
    title: "Lives Impacted",
    value: 1000,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-clock-8"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 8 14" />
      </svg>
    ),
    title: "Volunteer Hours",
    value: 5000,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-handshake"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
    title: "Community Partners",
    value: 25,
  },
]

interface ImpactCardProps {
  icon: React.ReactNode
  title: string
  value: number
  index: number
}

const ImpactCard: React.FC<ImpactCardProps> = ({ icon, title, value, index }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.3 })

  const iconVariants: Variants = {
    hidden: { scale: 0, rotate: -30 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10,
        delay: 0.1 + index * 0.1,
      },
    },
  }

  const numberVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3 + index * 0.1,
      },
    },
  }

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: 15,
      rotateY: -15,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  }

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        transition: { duration: 0.3 },
      }}
      className="group relative overflow-hidden rounded-2xl bg-white/10 p-8 shadow-xl transition-all duration-300 backdrop-blur-sm bg-gradient-to-b from-[#f5f3ed] via-[#e8e2d1] to-[#f5f3ed]"
    >
      {/* Background gradient that animates on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#9b8a6b]/20 to-[#d1c6a8]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

      {/* Card content */}
      <div className="relative z-10">
        <motion.div
          variants={iconVariants}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7d6d52] to-[#d1c6a8] p-4 text-black shadow-lg shadow-[#7d6d52]/20 transition-all duration-300 group-hover:shadow-[#7d6d52]/30"
        >
          {icon}
        </motion.div>

        <h3 className="mb-3 text-xl font-bold text-black">{title}</h3>

        <motion.div variants={numberVariants} className="relative">
        <span className="relative text-4xl font-bold text-black">
  <span className="absolute inset-0 bg-gradient-to-r from-[#d1c6a8] to-white bg-clip-text text-transparent mix-blend-multiply">
    {isInView ? value.toLocaleString() : "0"}
  </span>
  {isInView ? value.toLocaleString() : "0"}
</span>


          {/* Animated underline */}
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
            className="mt-2 h-1 rounded-full bg-gradient-to-r from-[#d1c6a8] to-[#b3a884]"
          ></motion.div>
        </motion.div>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute -bottom-2 -right-2 h-16 w-16 rounded-full bg-gradient-to-br from-[#b3a884]/50 to-[#d1c6a8]/50 opacity-50 blur-xl transition-all duration-300 group-hover:opacity-80"></div>
    </motion.div>
  )
}

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  const headingVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const textVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, delay: 0.3 },
    },
  }

  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.5,
        type: "spring",
        stiffness: 200,
      },
    },
  }

  return (
    <AuroraBackground>
    <section ref={sectionRef} className="relative text-black overflow-hidden pt-12 lg:pt-16 lg:pb-8 ">
      <div className="absolute inset-0">
        
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16 text-center text-4xl font-bold text-black md:text-5xl"
        >
          Our{" "}
          <span className="relative">
            Impact
            <motion.span
              className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-[#d1c6a8] to-[#b3a884]"
              initial={{ width: 0 }}
              animate={isInView ? { width: "100%" } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.span>
          </span>
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {impactData.map((item, index) => (
            <ImpactCard key={index} {...item} index={index} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.h3
            variants={headingVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-6 text-2xl font-semibold text-black"
          >
            Making a Difference in Our Community
          </motion.h3>

          <motion.p
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mx-auto mb-10 max-w-3xl text-xl leading-relaxed text-black"
          >
            At Rotaract, we&apos;re committed to positive change. Through our dedicated volunteers and impactful
            projects, we&apos;ve touched thousands of lives, fostered community partnerships, and contributed countless
            hours to make our world a better place. Join us in our mission to serve, learn, and grow together.
          </motion.p>

          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <a
              href="#join-us"
              className="group relative inline-flex items-center overflow-hidden rounded-full bg-white px-8 py-4 font-bold text-[#5f5239] shadow-lg transition-all duration-300 hover:shadow-[#b3a884]/30 hover:shadow-xl"
            >
              <span className="text-lg relative z-10">Get Involved</span>
              <span className="absolute bottom-0 left-0 h-full w-0 bg-gradient-to-r from-[#5f5239] to-[#b3a884] transition-all duration-500 group-hover:w-full"></span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
    </AuroraBackground>

  )
}