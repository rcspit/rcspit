"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Calendar, Clock, MapPin } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { AuroraBackground } from "@/components/ui/aurora-background"

// Sample event data - replace with your actual events
const events = [
  {
    id: 1,
    title: "Beach Cleaning",
    month: "October",
    description:
      "Held a beach cleaning drive.",
    image: "/event-beach.jpg",
    date: "October 13, 2024",
    time: "9:00 AM - 1:00 PM",
    location: "Mahim Beach",
  },
  {
    id: 2,
    title: "The AI/ML Workshop",
    month: "October",
    description:
      "Organized an AI/ML Workshop",
    image: "/event-aiml.jpg",
    date: "October 19, 2024",
    time: "9:00 AM - 5:00 PM",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 3,
    title: "Umeed Clothes Donation Drive",
    month: "October",
    description:
      "Organized a clothes donation drive.",
    image: "/event-umeed.jpg",
    date: "October 21, 2024",
    time: "4:00 PM - 7:00 PM",
    location: "Near the College Premises",
  },
  {
    id: 4,
    title: "The Trek",
    month: "November",
    description:
      "Organized a fun trek to the Fort",
    image: "/event-trek.jpg",
    date: "November 23, 2024",
    time: "10:00 AM - 4:00 PM",
    location: "Raigad Fort",
  },
  {
    id: 12,
    title: "Technovate Hakcathon [R.C 3141 District Event]",
    month: "November",
    description:
      "Annual hackathon by the District to promote innovation and technology in the community. Compete with fellow tech enthusiasts to develop solutions to real-world problems and win exciting prizes.",
    image: "/event-hack.jpg",
    date: "November 9-10, 2024",
    time: "All Day",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 5,
    title: "Art Shaala",
    month: "January",
    description:
      "Connect with professionals and fellow Rotaractors in a casual networking setting. Expand your professional network and explore potential career opportunities in a relaxed atmosphere.",
    image: "/event-art.jpg",
    date: "January 26, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 6,
    title: "A Sweet Tribute",
    month: "January",
    description:
      "Empowering young leaders through workshops, speakers, and networking opportunities. Develop essential leadership skills and connect with like-minded individuals committed to positive change.",
    image: "/event-tribute.jpg",
    date: "January 31, 2025",
    time: "9:00 AM - 4:00 PM",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 7,
    title: "Dil Dhadakne Do",
    month: "February",
    description:
      "Organized a casual event for the youth.",
    image: "/event-prom.jpg",
    date: "February 12, 2025",
    time: "10:00 AM - 3:00 PM",
    location: "The Dansing Bottle",
  },
  {
    id: 9,
    title: "MIPS Movie Initiative",
    month: "February",
    description:
      "Annual fundraising event to support our community projects for the year. Join us for an elegant evening of dining, entertainment, and charitable giving to support our initiatives.",
    image: "/event-movie.jpg",
    date: "February 15, 2025",
    time: "7:00 PM - 10:00 PM",
    location: "Inorbit Mall, Andheri",
  },
  
  {
    id: 11,
    title: "The Pad Project",
    month: "February",
    description:
      "Educational campaign on sustainable practices and environmental conservation. Learn practical ways to reduce your carbon footprint and contribute to a healthier planet.",
    image: "/event-pad.jpg",
    date: "February 23, 2025",
    time: "11:00 AM - 3:00 PM",
    location: "JVPD, Juhu",
  },
  {
    id: 8,
    title: "MUNIFY Model United Nations",
    month: "February",
    description:
      "Collaboration with international Rotaract clubs on a global service initiative. Join forces with Rotaractors worldwide to address pressing global challenges through coordinated action.",
    image: "/event-mun.jpg",
    date: "February 15, 2025",
    time: "All Day",
    location: "S.P.I.T, Andheri",
  },
  
  
  {
    id: 10,
    title: "A Fun Day Out",
    month: "February",
    description:
      "Collecting and distributing food to families in need during the holiday season. Help ensure everyone in our community can enjoy a nutritious holiday meal by contributing non-perishable food items.",
    image: "/event-dayout.jpg",
    date: "February 26, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Near the College Premises",
  },
  

]

export default function FullScreenEvents() {
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Set mounted state for client-side animations
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null // Prevent flash of unstyled content
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <HeroSection />

      {/* Events Section */}
      <div ref={containerRef} className="relative">
        {events.map((event, index) => (
          <FullScreenEvent key={event.id} event={event} index={index} />
        ))}
      </div>
    </div>
  )
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2])

  return (
    <div ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y, scale }}>
        <Image
          src="/event-mun.jpg?height=1080&width=1920"
          alt="Rotaract Events"
          fill
          className="object-cover brightness-[0.4]"
          priority
        />
      </motion.div>

      <motion.div className="relative z-10 text-center px-4 max-w-4xl" style={{ opacity }}>
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Rotaract Club Events
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-white/90 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Join us in making a difference through service and leadership
        </motion.p>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
      >
        <div className="w-8 h-14 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-3 bg-white/80 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </div>
  )
}

interface EventProps {
  event: {
    id: number
    title: string
    month: string
    description: string
    image: string
    date: string
    time: string
    location: string
  }
  index: number
}

function FullScreenEvent({ event, index }: EventProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Alternate between pastel blue and white
  const bgColor = index % 2 === 0 ? "bg-gradient-to-br from-[#b3a884] to-[#d1c6a8]" : "bg-gradient-to-br from-white to-[#d1c6a8]"
  const textColor = index % 2 === 0 ? "text-gray-900" : "text-gray-800"
const monthX = useTransform(scrollYProgress, [0, 1], [0, -200]) // Add this with other transforms

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.95, 1, 1, 0.8])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.97, 1, 1, 1])
  const imageX = useTransform(scrollYProgress, [0, 1], [0, -200])
  const contentX = useTransform(scrollYProgress, [0, 1], [0, -200])

  // Alternate layout for even/odd events
  const isEven = index % 2 === 0

  return (
    <AuroraBackground>
    <motion.div
      ref={ref}
      className={cn(
        "min-h-screen flex items-center justify-center overflow-hidden -mt-1",
        bgColor,
      )}
      style={{ opacity, scale }}
    >
      {/* Month indicator */}
     

<div className="container mx-auto pl-24 h-full flex flex-col md:flex-row items-center justify-center gap-12 py-12"> 
        {/* Image */}
        <motion.div
          className={cn(
            "w-full md:w-1/3 flex justify-center items-center order-1",
            isEven ? "md:order-1" : "md:order-2",
          )}
          style={{ x: isEven ? imageX : contentX }}
        >
<div className="relative w-full max-w-xl aspect-[4/3] rounded-xl overflow-hidden shadow-xl"> 
            <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className={cn(
            "w-full md:w-1/2 flex flex-col justify-center order-2",
            isEven ? "md:order-2" : "md:order-1",
            textColor,
          )}
          style={{ x: isEven ? contentX : imageX }}
        >
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-bold leading-tight"> {event.title}</h2>

            <p className={cn("text-md md:text-lg", textColor)}>{event.description}</p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-3" />
                <span className="text-lg font-semibold">{event.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-3" />
                <span className="text-lg font-semibold">{event.time}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-3" />
                <span className="text-lg font-semibold">{event.location}</span>
              </div>
            </div>
            </div>
          </motion.div>
           <motion.div 
  className="absolute bottom-10 right-10 opacity-50 pointer-events-none"
  style={{ x: monthX }}
>
  <span className="text-[30px] md:text-[60px] font-bold text-[#2a2117]">
    {event.month}
  </span>
</motion.div>
      </div>
      </motion.div>
      </AuroraBackground>
  )
}