"use client"

import type React from "react"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { Home, Users, Calendar, MessageSquare, Phone, Info, Menu, X } from "lucide-react"

// Add Poppins font
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
}

const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#about", label: "About", icon: Info },
  { href: "/team", label: "Team", icon: Users },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/#testimonials", label: "Testimonials", icon: MessageSquare },
  { href: "/#contact", label: "Contact", icon: Phone },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  const pathname = usePathname()
  const [activeItem, setActiveItem] = useState(pathname)

  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.98])
  const headerBlur = useTransform(scrollY, [0, 100], [0, 8])
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.9])

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      if (scrollTop > 50) {
        setHasScrolled(true)
      } else {
        setHasScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Update active item based on pathname
  useEffect(() => {
    setActiveItem(pathname)
  }, [pathname])

  // Handle hash links for smooth scrolling
  const handleNavClick = (href: string) => {
    setActiveItem(href)
    setMobileMenuOpen(false)

    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <>
      <motion.header
        ref={headerRef}
        style={{
          opacity: headerOpacity,
          backdropFilter: `blur(${headerBlur}px)`,
        }}
        className={`fixed top-0 left-0 right-0 z-20 transition-all duration-300 flex justify-center ${
          hasScrolled ? "py-2" : "py-4"
        } ${poppins.variable} font-sans`}
      >
        <div className="container mx-auto px-4 flex justify-center">
          {/* Circular Navbar Container */}
          <motion.div
            className={`relative rounded-full shadow-lg flex items-center justify-between px-4 py-1
              ${hasScrolled ? "w-[100%] max-w-3xl" : "w-[100%] max-w-4xl"}
              bg-white/90 backdrop-blur-md transition-all duration-300`}
            style={{
              background: "radial-gradient(circle at center, rgba(255,255,255,0.95) 30%, rgba(232,226,209,0.85) 100%)",
            }}
          >
            {/* Left Gradient Accent */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-[#b3a884]/40 to-[#e8e2d1]/10 blur-md"></div>

            {/* Right Gradient Accent */}
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-l from-[#b3a884]/40 to-[#e8e2d1]/10 blur-md"></div>

            {/* Logo and Name */}
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                style={{ scale: logoScale }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="relative h-10 w-10 md:h-16 md:w-16 overflow-visible"
              >
                <img src="../rc_logo_trans.png" alt="Rotaract Logo" className="h-full w-full object-contain" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M50 15A35 35 0 1 0 50 85A35 35 0 1 0 50 15Z"
                      stroke="currentColor"
                      strokeWidth="0"
                      fill="none"
                    />
                  </svg>
                </motion.div>
              </motion.div>

              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={` font-bold hidden sm:inline-block ${
                  hasScrolled ? "text-md text-gray-800" : "text-lg text-gray-800"
                }`}
              >
                <span className="text-[#5f5239]">Rotaract</span> Club of SPIT
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden md:flex space-x-1"
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <Link
                    href={item.href}
                    className="relative group flex items-center px-3 py-2 text-md font-bold transition-colors rounded-full"
                    onClick={() => handleNavClick(item.href)}
                  >
                    <item.icon
                      className={`mr-1 h-4 w-4 ${
                        activeItem === item.href ? "text-[#5f5239]" : "text-gray-700 group-hover:text-[#5f5239]"
                      }`}
                    />
                    <span
                      className={`relative z-10
                        ${hasScrolled ? "text-[10px]" : "w-[100%] text-[13px]"}  ${
                        activeItem === item.href ? "text-[#5f5239]" : "text-gray-700 group-hover:text-[#5f5239]"
                      }`}
                    >
                      {item.label}
                    </span>

                    {/* Hover indicator */}
                    <motion.span
                      className="absolute inset-0  -z-0"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileHover={{
                        opacity: 1,
                        scale: 1,
                        backgroundColor: "rgba(232, 226, 209, 0.4)", // blue-100 with opacity
                      }}
                      transition={{ duration: 0.2 }}
                    />

                    {/* Active indicator - Circular outline */}
                    {/* {activeItem === item.href && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 -z-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg className="w-full h-full absolute inset-0" viewBox="1 1 99 36" preserveAspectRatio="none">
  <path
    d="M5,20 A15,15 0 0,1 20,5 H80 A15,15 0 0,1 95,20 A15,15 0 0,1 80,35 H20 A15,15 0 0,1 5,20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="text-[#7d6d52]"
  />
</svg>

                      </motion.div>
                    )} */}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center h-10 w-10 rounded-full bg-[#f5f3ed] text-[#5f5239] hover:bg-[#e8e2d1] transition-colors"
              aria-label="Toggle menu"
            >
              <span className="sr-only">Open main menu</span>
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed top-20 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg shadow-lg md:hidden overflow-hidden ${poppins.variable} font-sans`}
          >
            <motion.nav
              className="container mx-auto px-4 py-4 flex flex-col space-y-1 max-w-md"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              initial="hidden"
              animate="show"
            >
              {navItems.map((item) => (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={item.href}
                    className={`relative flex items-center px-4 py-3 text-md font-bold rounded-lg transition-colors ${
                      activeItem === item.href
                        ? "bg-[#f5f3ed] text-[#5f5239]"
                        : "text-gray-700 hover:bg-gray-50 hover:text-[#5f5239]"
                    }`}
                    onClick={() => handleNavClick(item.href)}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    <span>{item.label}</span>

                    {/* Mobile active indicator - Circular arc */}
                    {activeItem === item.href && (
                      <motion.div
                        layoutId="mobileActiveIndicator"
                        className="absolute right-3 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24">
                          <circle
                            cx="12"
                            cy="12"
                            r="8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeDasharray="38 50"
                            className="text-[#7d6d52]"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative elements that connect navbar to hero section */}
      <div className="relative">
        <motion.div
          className="absolute top-20 left-0 right-0 h-20 pointer-events-none z-10"
          style={{
            background: `linear-gradient(to bottom, 
              ${hasScrolled ? "rgba(255, 255, 255, 0.6)" : "rgba(255, 255, 255, 0)"} 0%, 
              rgba(255, 255, 255, 0) 100%)`,
          }}
        />

        {/* Decorative geometric shapes */}
        <div className="absolute top-20 left-0 right-0 overflow-hidden h-40 pointer-events-none z-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute opacity-10"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 30}px`,
                height: `${20 + Math.random() * 30}px`,
                borderRadius: Math.random() > 0.5 ? "50%" : "0%",
                background: i % 2 === 0 ? "rgba(179, 168, 132, 0.3)" : "rgba(125, 109, 82, 0.3)",
                rotate: `${Math.random() * 360}deg`,
              }}
              animate={{
                y: [0, 10, 0],
                rotate: [`${Math.random() * 360}deg`, `${Math.random() * 360 + 180}deg`],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Spacer to push content below fixed navbar */}
    </>
  )
}

