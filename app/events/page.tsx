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
    month: "September",
    description:
      "Join us for a day of community service as we clean up local parks and streets. This initiative aims to beautify our community spaces and raise awareness about environmental responsibility.",
    image: "/event-beach.jpg",
    date: "September 15, 2025",
    time: "9:00 AM - 1:00 PM",
    location: "Mahim Beach",
  },
  {
    id: 2,
    title: "The R.C Trek",
    month: "October",
    description:
      "Partner with the Red Cross for our annual blood donation drive. Your donation can save up to three lives and help maintain vital blood supplies for medical emergencies.",
    image: "/event-trek.jpg",
    date: "October 10, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Raigad Fort",
  },
  {
    id: 3,
    title: "Technovate Hakcathon",
    month: "November",
    description:
      "Professional development workshop featuring industry leaders and career coaches. Gain valuable insights into career advancement strategies and networking opportunities.",
    image: "/event-hack.jpg",
    date: "November 9-10, 2025",
    time: "All Day",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 4,
    title: "R.C Movie Initiative",
    month: "December",
    description:
      "Annual fundraising event to support our community projects for the year. Join us for an elegant evening of dining, entertainment, and charitable giving to support our initiatives.",
    image: "/event-movie.jpg",
    date: "December 22, 2025",
    time: "7:00 PM - 10:00 PM",
    location: "Grand Hotel",
  },
  {
    id: 5,
    title: "A Special Tribute",
    month: "December",
    description:
      "Empowering young leaders through workshops, speakers, and networking opportunities. Develop essential leadership skills and connect with like-minded individuals committed to positive change.",
    image: "/event-tribute.jpg",
    date: "December 18, 2025",
    time: "9:00 AM - 4:00 PM",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 6,
    title: "R.C Pad Project",
    month: "January",
    description:
      "Educational campaign on sustainable practices and environmental conservation. Learn practical ways to reduce your carbon footprint and contribute to a healthier planet.",
    image: "/event-pad.jpg",
    date: "January 5, 2025",
    time: "11:00 AM - 3:00 PM",
    location: "JVPD, Juhu",
  },
  {
    id: 7,
    title: "R.C Model United Nations",
    month: "February",
    description:
      "Collaboration with international Rotaract clubs on a global service initiative. Join forces with Rotaractors worldwide to address pressing global challenges through coordinated action.",
    image: "/event-mun.jpg",
    date: "February 12-13, 2025",
    time: "All Day",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 8,
    title: "The Prom Night",
    month: "February",
    description:
      "Promoting healthy lifestyles through education, screenings, and activities. Access free health screenings, fitness demonstrations, and wellness resources for your overall well-being.",
    image: "/event-prom.jpg",
    date: "February 8, 2025",
    time: "10:00 AM - 3:00 PM",
    location: "The Dansing Bottle",
  },
  {
    id: 9,
    title: "The AI/ML Workshop",
    month: "September",
    description:
      "Collecting school supplies for underprivileged children in our community. Help ensure every child has the tools they need to succeed academically by donating essential school supplies.",
    image: "/event-aiml.jpg",
    date: "September 1, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "S.P.I.T, Andheri",
  },
  {
    id: 10,
    title: "ArtShaalaa",
    month: "October",
    description:
      "Connect with professionals and fellow Rotaractors in a casual networking setting. Expand your professional network and explore potential career opportunities in a relaxed atmosphere.",
    image: "/event-art.jpg",
    date: "October 17, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "Business Hub",
  },
  {
    id: 11,
    title: "R.C S.P.I.T Day Out",
    month: "November",
    description:
      "Collecting and distributing food to families in need during the holiday season. Help ensure everyone in our community can enjoy a nutritious holiday meal by contributing non-perishable food items.",
    image: "/event-dayout.jpg",
    date: "November 20, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Food Bank",
  },
  {
    id: 12,
    title: "R.C Umeed Clothes Donation Drive",
    month: "December",
    description:
      "End-of-year celebration and fundraiser for our holiday charity projects. Join us for a festive evening of dancing, dining, and giving back to support our seasonal community initiatives.",
    image: "/event-umeed.jpg",
    date: "December 15, 2025",
    time: "7:00 PM - 11:00 PM",
    location: "Grand Ballroom",
  },
  {
    id: 13,
    title: "R.C Cancer Awareness Conference",
    month: "December",
    description:
      "End-of-year celebration and fundraiser for our holiday charity projects. Join us for a festive evening of dancing, dining, and giving back to support our seasonal community initiatives.",
    image: "/event-cancer.jpg",
    date: "December 15, 2025",
    time: "7:00 PM - 11:00 PM",
    location: "Google Meet",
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
          src="/event-hack.jpg?height=1080&width=1920"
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
  const bgColor = index % 2 === 0 ? "bg-gradient-to-br from-blue-300 to-blue-200" : "bg-gradient-to-br from-white to-blue-200"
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
     

<div className="container mx-auto px-4 h-full flex flex-col md:flex-row items-center justify-center gap-8 py-12"> // Reduced gap and padding
        {/* Image */}
        <motion.div
          className={cn(
            "w-full md:w-1/2 flex justify-center items-center order-1",
            isEven ? "md:order-1" : "md:order-2",
          )}
          style={{ x: isEven ? imageX : contentX }}
        >
<div className="relative w-full max-w-xl aspect-[4/3] rounded-xl overflow-hidden shadow-xl"> // Reduced from max-w-2xl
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
            <h2 className="text-3xl md:text-4xl font-bold leading-tight"> {event.title}</h2>

            <p className={cn("text-lg md:text-xl", textColor)}>{event.description}</p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-3" />
                <span className="text-xl font-semibold">{event.date}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-3" />
                <span className="text-xl font-semibold">{event.time}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-3" />
                <span className="text-xl font-semibold">{event.location}</span>
              </div>
            </div>
            </div>
          </motion.div>
           <motion.div 
  className="absolute bottom-10 right-10 opacity-50 pointer-events-none"
  style={{ x: monthX }}
>
  <span className="text-[30px] md:text-[60px] font-bold text-blue-900">
    {event.month}
  </span>
</motion.div>
      </div>
      </motion.div>
      </AuroraBackground>
  )
}