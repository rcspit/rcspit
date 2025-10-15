/* eslint-disable @next/next/no-img-element */
"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Sparkles } from 'lucide-react'
import { FaInstagram, FaLinkedin } from 'react-icons/fa'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import TextMosaicAnimation from "./PuzzleAnimation"
import { AuroraBackground } from "@/components/ui/aurora-background"
import Footer from "../landing-page/Footer"
import Image from "next/image"

// Department colors - more vibrant



// Team data structure remains the same as before, but with added fun facts and quotes
const executiveCore = [
    { 
      name: "Rishi Sharma", 
      position: "President",
      department: "Executive",
      image: "/rishisharma.jpg",
      funFact: "Love to u ❤️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    
    {
      name: "Heer Gandhi",
      position: "Secretary, Finance Head",
      department: "Executive",
      image: "/heergandhi.JPG",
      funFact: "Bata bro sort karte hai 🤝",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vidit Rane", 
      position: "Vice President",
      department: "Executive",
      image: "/viditrane.jpg",
      funFact: "Attachment Issues Expert 🧠",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Tanay Kinariwala",
      position: "Joint Secretary",
      department: "Executive",
      image: "/tanaykinariwala.jpg",
      funFact: "Doesn't have autocorrect 🤷‍♂️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Harsh Bhatt",
      position: "Treasurer",
      department: "Executive",
      image: "/harshbhatt.jpg",
      funFact: "How many chairs? 🪑",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Ria Talsania",
      position: "Sergeant-At-Arms",
      department: "Executive",
      image: "/riatalsania-min.jpg",
      funFact: "Sky full of stars 🌌",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Devika Nikam",
      position: "HRD",
      department: "Executive",
      image: "/devikanikam.jpg",
      funFact: "999+ unread msgs 📥",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    }
  ];
  
  const boardOfDirectors = [
    { 
      name: "Vidit Rane", 
      position: "Digital Communication", 
      department: "Digital",
      image: "/viditrane-min.jpg",
      funFact: "Certified fumbler 🤹‍♂️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Anushka Kenia", 
      position: "Digital Communication", 
      department: "Digital",
      image: "/anushkakenia.jpg",
      funFact: "I'd explain, but nap first 😴",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Rishi Sharma", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/rishisharma.jpg",
      funFact: "Marketing karo paise nai hai 💸",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Anjali Bobade", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/anjalibobade.jpg",
      funFact: "I don't trip I do random gravity checks 🌍",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vishal Raina", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/vishalraina-min.jpg",
      funFact: "Kash is king 👑",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Darsh Tulsiyan", 
      position: "Public Relations", 
      department: "PR",
      image: "/darshtulsiyan.jpg",
      funFact: "Professional Prompt Engineer 🧑🏻‍💻",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vanshi Gathani", 
      position: "Public Relations", 
      department: "PR",
      image: "/vanshigathani-min.jpg",
      funFact: "Eyes always on the prize. All 4 of them 👀",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Kshitij Aggarwal", 
      position: "Club Service", 
      department: "Service",
      image: "/kshitijaggarwal-min.jpg",
      funFact: "Rizzed em now they're MIA 💔",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Mahir Shah", 
      position: "Professional Development", 
      department: "Development",
      image: "/mahirshah.jpg",
      funFact: "PD in Mumbai 🌆",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Hetanshi Shah", 
      position: "International Services", 
      department: "International",
      image: "/hetanshishah.jpg",
      funFact: "I (over)think then I forget 🤯",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Pushkar Mhatre", 
      position: "International Services", 
      department: "International",
      image: "/pushhkarmhatre.jpg",
      funFact: "Menace 😈",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Sakshi Jadhav", 
      position: "Social Media Manager", 
      department: "Digital",
      image: "/sakshijadhav.jpg",
      funFact: "Knows insta algorithm but not DSA 📊",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Heer Gandhi", 
      position: "Sports Director", 
      department: "Sports",
      image: "/heergandhi.JPG",
      funFact: "Only believe in Jassi bhai 🙏",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Parth Palekar", 
      position: "Community Services", 
      department: "Service",
      image: "/parthpalekar.jpg",
      funFact: "Figuring it out 🧩",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Aparna Jha", 
      position: "Community Services", 
      department: "Service",
      image: "/aparnajha.JPG",
      funFact: "Overworked and underpaid.",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Arjun", 
      position: "Professional Development", 
      department: "Development",
      image: "/arjun.jpg",
      funFact: "BD in Manali 🏔️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    }
  ];
  //const departments = ["All", "Digital", "Marketing", "PR", "Service", "Development", "International", "Sports"]

  export default function TeamPage() {
    //const [hoveredMember, setHoveredMember] = useState<string | null>(null)
    const containerRef = useRef<HTMLDivElement>(null)
  
    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start end", "end start"]
    })
    
    //const allMembers = [...executiveCore, ...boardOfDirectors]
  
    //const letterPositions = useTransform(scrollYProgress, [0, 1], [0, 100])
  
    const headingY = useTransform(scrollYProgress, [0, 0.2], [50, 0])
    const headingOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])
   
    const [filter, setFilter] = useState("All");

  // Group directors by department
  const directorsByDept: { [key: string]: typeof boardOfDirectors[0][] } = boardOfDirectors.reduce((acc: { [key: string]: typeof boardOfDirectors[0][] }, director) => {
    if (!acc[director.department]) {
      acc[director.department] = [];
    }
    acc[director.department].push(director);
    return acc;
  }, {});

    // Animation variants
    // const containerVariants = {
    //   hidden: { opacity: 0 },
    //   show: {
    //     opacity: 1,
    //     transition: {
    //       staggerChildren: 0.1
    //     }
    //   }
    // };
    return (
      <AuroraBackground>
        <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-[#e8e2d1] to-white py-6 px-4 sm:px-6 lg:px-8 font-sans">
          <div className="relative  mx-auto">
            {/* Header */}
            <motion.div 
              style={{ y: headingY, opacity: headingOpacity }}
              className="text-center mb-16"
            >
            
{/* <h1 className="text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#5f5239] to-[#b3a884]">
  Meet The Team
</h1>
<p className="text-2xl text-gray-600 font-light">
  The passionate individuals behind Rotaract Club of SPIT
</p> */}
            </motion.div>
  
            {/* Executive Core */}
            <section className="mb-16 px-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-5xl font-bold text-center pb-10 mb-12 bg-clip-text underline text-transparent bg-gradient-to-r from-[#3a2f1f] to-[#b3a884]"
              >
                Executive Core
              </motion.h2>
              <div className="flex justify-center items-center">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {executiveCore.map((member) => (
                    <motion.div
                      key={member.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className="group relative"
                    >
                      {/* Blue frame overlay */}
                      <div className="absolute -top-2 -right-2 w-full h-full bg-[#9b8a6b] rounded-none"></div>

                      {/* Main card */}
                      <div className="relative bg-white rounded-none overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl border border-gray-200">
                        <div className="aspect-square relative">
                          <Image
  src={member.image}
  alt={member.name}
  width={380}
  height={380}
  className="w-full h-full object-cover"
/>
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-2xl font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {member.funFact}
                            </p>
                            <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <a
                                href={member.socialLinks.instagram}
                                className="p-2 bg-white/20 rounded-none hover:bg-white/30"
                              >
                                <FaInstagram className="w-6 h-6" />
                              </a>
                              <a
                                href={member.socialLinks.linkedin}
                                className="p-2 bg-white/20 rounded-none hover:bg-white/30"
                              >
                                <FaLinkedin className="w-6 h-6" />
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="p-6 bg-[#d1c6a8] rounded-[0_0_0_0] -mt-4 relative z-10 text-center">
                          <h3 className="text-2xl font-bold text-gray-900">Rtr. {member.name}</h3>
                          <p className="text-xl text-gray-800">{member.position}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
  
            {/* Board of Directors */}
            <section className="space-y-12 px-18">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold text-center mb-12 bg-clip-text underline  text-transparent bg-gradient-to-r from-[#3a2f1f] to-[#b3a884]"
                >
                Board of Directors
              </motion.h2>
      
              <div className="flex justify-end mb-12">
              <Select onValueChange={setFilter}>
                <SelectTrigger className="w-[200px] bg-gradient-to-r from-[#7d6d52] to-[#5f5239] text-white hover:from-[#5f5239] hover:to-[#4a3d2a] text-lg py-6 rounded-md border-0">
                  <SelectValue placeholder="Filter by Department" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-800 text-lg rounded-md border border-blue-100">
                  <SelectItem value="All" className="py-2">
                    All Departments
                  </SelectItem>
                  {Object.keys(directorsByDept).map((dept) => (
                    <SelectItem key={dept} value={dept} className="py-2">
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

              {Object.entries(directorsByDept)
                .filter(([dept]) => filter === "All" || dept === filter)
                .map(([department, members]) => (
                  <motion.div 
                    key={department}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mb-10"
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <Sparkles className="w-6 h-6 text-[#9b8a6b]" />
                      <h3 className="text-2xl font-bold text-gray-700">
                        {department}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {members.map((member, index) => (
                        <motion.div
                          key={member.name}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          className="group relative"
                          whileHover={{ y: -5 }}
                        >
                          {/* Blue frame overlay */}
                          <div className="absolute -top-3 -right-3 w-full h-full bg-[#9b8a6b] rounded-none">
                            <motion.div
                              className="absolute -top-1 -right-1 w-2 h-2 bg-[#d1c6a8]"
                              animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.2,
                              }}
                            />
                          </div>
                          
                          {/* Main card */}
                          <div className="relative bg-white rounded-none overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl border border-gray-200">
                            <div className="aspect-square relative">
                              <Image
  src={member.image}
  alt={member.name}
  width={380}
  height={380}
  className="w-full h-full object-cover"
/>
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-xl font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  {member.funFact}
                                </p>
                                <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  <a href={member.socialLinks.instagram} className="p-2 bg-white/20 rounded-none hover:bg-white/30">
                                    <FaInstagram className="w-5 h-5"/>
                                  </a>
                                  <a href={member.socialLinks.linkedin} className="p-2 bg-white/20 rounded-none hover:bg-white/30">
                                    <FaLinkedin className="w-5 h-5" />
                                  </a>
                                </div>
                              </div>
                            </div>
                            <div className="p-6 bg-white text-[#7d6d52] relative z-10 text-center">
                              <h3 className="text-2xl font-bold">{member.name}</h3>
                              <p className="text-xl opacity-75">{member.position}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))
              }
            </section>
          </div>
  
          
        </div>
        
      </AuroraBackground>
    );
  }
  
  