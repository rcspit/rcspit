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

// Department colors - more vibrant



// Team data structure remains the same as before, but with added fun facts and quotes
const executiveCore = [
    { 
      name: "Jai Shah", 
      position: "President",
      department: "Executive",
      image: "/images/jaishah.jpg",
      funFact: "Makes the best coffee in town! ☕",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    
    {
      name: "Dhruv Shah",
      position: "Secretary, Finance Head",
      department: "Executive",
      image: "/images/dhruvshah.jpg",
      funFact: "Can solve a Rubik's cube blindfolded 🧊",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Aaron Mascarenhas", 
      position: "Vice President",
      department: "Executive",
      image: "/images/aaronmascarenhas.jpg",
      funFact: "Professional karaoke champion 🎤",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Tanay Kinariwala",
      position: "Joint Secretary",
      department: "Executive",
      image: "/images/tanaykinariwala.jpg",
      funFact: "Fluent in 5 languages 🗣️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Harsh Bhatt",
      position: "Treasurer",
      department: "Executive",
      image: "/images/harshbhatt.jpg",
      funFact: "Amateur astronomer, can name 50 constellations 🔭",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Ria Talsania",
      position: "Sergeant-At-Arms",
      department: "Executive",
      image: "/images/riatalsania.jpg",
      funFact: "National level chess player ♟️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    {
      name: "Devika Nikam",
      position: "HRD",
      department: "Executive",
      image: "/images/devikanikam.jpg",
      funFact: "Certified yoga instructor 🧘‍♀️",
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
      image: "/images/viditrane.jpg",
      funFact: "Developed a popular mobile app 📱",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vriddhi Vashi", 
      position: "Digital Communication", 
      department: "Digital",
      image: "/images/vriddhivashi.jpg",
      funFact: "Runs a tech blog with 10k followers 💻",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Anushka Kenia", 
      position: "Digital Communication", 
      department: "Digital",
      image: "/images/anushkakenia.jpg",
      funFact: "Graphic design wizard 🎨",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Rishi Sharma", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/images/rishisharma.jpg",
      funFact: "Won a national level debate competition 🏆",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Anjali Bobade", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/images/anjalibobade.jpg",
      funFact: "Successful food blogger on the side 🍔",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vishal Raina", 
      position: "Marketing Head", 
      department: "Marketing",
      image: "/images/vishalraina.jpg",
      funFact: "Amateur stand-up comedian 🎭",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Darsh Tulsiyan", 
      position: "Public Relations", 
      department: "PR",
      image: "/images/darshtulsiyan.jpg",
      funFact: "Published author of a mystery novel 📚",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Devanshi Gupta", 
      position: "Public Relations", 
      department: "PR",
      image: "/images/devanshigupta.jpg",
      funFact: "Trained classical dancer 💃",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Vanshi Gathani", 
      position: "Public Relations", 
      department: "PR",
      image: "/images/vanshigathani.jpg",
      funFact: "Hosts a popular local radio show 🎙️",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Harsh Malpani", 
      position: "Club Service", 
      department: "Service",
      image: "/images/harshmalpani.jpg",
      funFact: "Volunteers at an animal shelter every weekend 🐾",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Kshitij Aggarwal", 
      position: "Club Service", 
      department: "Service",
      image: "/images/kshitijaggarwal.jpg",
      funFact: "Organizes annual blood donation drives 🩸",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Mahir Shah", 
      position: "Professional Development", 
      department: "Development",
      image: "/images/mahirshah.jpg",
      funFact: "Mentors underprivileged students in coding 👨‍💻",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Aparna Jha", 
      position: "Community Services", 
      department: "Service",
      image: "/images/aparnajha.jpg",
      funFact: "Started a community garden project 🌱",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Parth Palekar", 
      position: "Community Services", 
      department: "Service",
      image: "/images/parthpalekar.jpg",
      funFact: "Leads weekend literacy programs for adults 📖",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Pushkar Mhatre", 
      position: "International Services", 
      department: "International",
      image: "/images/pushhkarmhatre.jpg",
      funFact: "Polyglot, speaks 7 languages fluently 🌍",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Hetanshi Shah", 
      position: "International Services", 
      department: "International",
      image: "/images/hetanshishah.jpg",
      funFact: "Organized a successful cultural exchange program 🤝",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Sakshi Jadhav", 
      position: "Social Media Manager", 
      department: "Digital",
      image: "/images/sakshijadhav.jpg",
      funFact: "TikTok influencer with over 100k followers 📱",
      socialLinks: {
        linkedin: "#",
        instagram: "#"
      }
    },
    { 
      name: "Heer Gandhi", 
      position: "Sports Director", 
      department: "Sports",
      image: "/images/heergandhi.jpg",
      funFact: "State-level table tennis champion 🏓",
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
        <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-blue-100 to-white py-6 px-4 sm:px-6 lg:px-8 font-sans">
          <div className="relative  mx-auto">
            {/* Header */}
            <motion.div 
              style={{ y: headingY, opacity: headingOpacity }}
              className="text-center mb-16"
            >
            
{/* <h1 className="text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-300">
  Meet The Team
</h1>
<p className="text-2xl text-gray-600 font-light">
  The passionate individuals behind Rotaract Club of SPIT
</p> */}
            </motion.div>
  
            {/* Executive Core */}
            <section className="mb-24 px-24">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-6xl font-bold text-center pb-10 mb-12 bg-clip-text underline text-transparent bg-gradient-to-r from-blue-800 to-blue-300"
              >
                Executive Core
              </motion.h2>
              <div className="flex justify-center items-center">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
                  {executiveCore.map((member) => (
                    <motion.div
                      key={member.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className="group relative"
                    >
                      {/* Blue frame overlay */}
                      <div className="absolute -top-2 -right-2 w-full h-full bg-blue-400 rounded-none"></div>

                      {/* Main card */}
                      <div className="relative bg-white rounded-none overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl border border-gray-200">
                        <div className="aspect-square relative">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {member.funFact}
                            </p>
                            <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <a
                                href={member.socialLinks.instagram}
                                className="p-2 bg-white/20 rounded-none hover:bg-white/30"
                              >
                                <FaInstagram className="w-4 h-4" />
                              </a>
                              <a
                                href={member.socialLinks.linkedin}
                                className="p-2 bg-white/20 rounded-none hover:bg-white/30"
                              >
                                <FaLinkedin className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="p-6 bg-blue-200 rounded-[0_0_0_0] -mt-4 relative z-10 text-center">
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
            <section className="space-y-12 px-24">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-6xl font-bold text-center mb-12 bg-clip-text underline  text-transparent bg-gradient-to-r from-blue-800 to-blue-300"
                >
                Board of Directors
              </motion.h2>
      
              <div className="flex justify-end mb-12">
              <Select onValueChange={setFilter}>
                <SelectTrigger className="w-[280px] bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 text-lg py-6 rounded-md border-0">
                  <SelectValue placeholder="Filter by Department" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-800 text-lg rounded-md border border-blue-100">
                  <SelectItem value="All" className="py-3">
                    All Departments
                  </SelectItem>
                  {Object.keys(directorsByDept).map((dept) => (
                    <SelectItem key={dept} value={dept} className="py-3">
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
                    className="mb-16"
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <Sparkles className="w-6 h-6 text-blue-400" />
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
                          <div className="absolute -top-3 -right-3 w-full h-full bg-blue-400 rounded-none">
                            <motion.div
                              className="absolute -top-1 -right-1 w-2 h-2 bg-blue-200"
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
                              <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  {member.funFact}
                                </p>
                                <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  <a href={member.socialLinks.instagram} className="p-2 bg-white/20 rounded-none hover:bg-white/30">
                                    <FaInstagram className="w-4 h-4"/>
                                  </a>
                                  <a href={member.socialLinks.linkedin} className="p-2 bg-white/20 rounded-none hover:bg-white/30">
                                    <FaLinkedin className="w-4 h-4" />
                                  </a>
                                </div>
                              </div>
                            </div>
                            <div className="p-6 bg-white text-blue-500 relative z-10 text-center">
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
  
  