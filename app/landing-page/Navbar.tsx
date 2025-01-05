/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

interface NavItem {
  href: string
  label: string
}

const navItems: NavItem[] = [
  { href: "/", label: "Home"},
  { href: "#about", label: "About"},
  { href: "/team", label: "Team" },
  { href: "/events", label: "Events" },
  { href: "#testimonials", label: "Testimonials"},
  { href: "#contact", label: "Contact"},
]

export default function Navbar() {
  //const [activeItem, setActiveItem] = useState("/")
  const [hasScrolled, setHasScrolled] = useState(false)

  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState(pathname);

  useEffect(() => {
    setActiveItem(pathname);
  }, [pathname]);


  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      if (scrollTop > 50) {
        setHasScrolled(true)
      } else {
        setHasScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      hasScrolled ? "bg-white/60 shadow-md backdrop-blur-md" : "bg-white"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <img src="../images/rc_logo_trans.png" alt="" className="size-12"/>
            <span className={`text-xl font-semibold ${hasScrolled ? "text-gray-800" : "text-gray-800"}`}>Rotaract Club of S.P.I.T</span>
          </Link>
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center px-3 py-2 text-md font-medium transition-colors ${
                  activeItem === item.href
                    ? hasScrolled ? "text-blue-400" : "text-blue-600"
                    : hasScrolled ? (activeItem === "/" || activeItem === "/team") ? "text-gray-500 hover:text-blue-600": "text-gray-600 hover:text-blue-600" : "text-gray-800 hover:text-blue-400"
                }`}
                onClick={() => setActiveItem(item.href)}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full scale-x-0 transition-transform duration-300 ${
                    activeItem === item.href ? "scale-x-100" : "group-hover:scale-x-100"
                  } `}
                />
              </Link>
            ))}
          </nav>
          <button className="md:hidden">
            <span className="sr-only">Open main menu</span>
            <svg
              className={`h-6 w-6 ${hasScrolled ? "text-white" : "text-gray-900"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

