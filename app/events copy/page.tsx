// 'use client';

// import { useState } from "react";
// import CardComponent from "@/components/Card";
// import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@nextui-org/react";
// import { motion, AnimatePresence } from 'framer-motion';
// import Navbar from "../landing-page/Navbar";

// const list2425 = [
//   {
//     title: "Orange Festival",
//     images: [
//       { img: "/assets/images/fruit3.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit.jpg" }
//     ],
//     price: "May 15, 2025",
//     para: "Join us for a celebration of citrus at our annual Orange Festival!",
//   },
//   {
//     title: "Banana Bonanza",
//     images: [
//       { img: "/assets/images/fruit3.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit.jpg" }
//     ],
//     price: "August 20, 2025",
//     para: "Go bananas at our tropical fruit extravaganza!",
//   },
//   {
//     title: "Raspberry Rave",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "July 10, 2024",
//     para: "Experience the berry best at our Raspberry Rave event!",
//   },
//   {
//     title: "Strawberry Soiree",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "June 5, 2024",
//     para: "Indulge in sweet strawberries at our annual Soiree!",
//   },
//   {
//     title: "Raspberry Rave",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "July 10, 2024",
//     para: "Experience the berry best at our Raspberry Rave event!",
//   },
//   {
//     title: "Strawberry Soiree",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "June 5, 2024",
//     para: "Indulge in sweet strawberries at our annual Soiree!",
//   }
// ];

// const list2324 = [
//   {
//     title: "Raspberry Rave",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "July 10, 2024",
//     para: "Experience the berry best at our Raspberry Rave event!",
//   },
//   {
//     title: "Strawberry Soiree",
//     images: [
//       { img: "/assets/images/fruit.jpg" },
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" }
//     ],
//     price: "June 5, 2024",
//     para: "Indulge in sweet strawberries at our annual Soiree!",
//   },
// ];

// const list2223 = [
//   {
//     title: "Apple Autumn",
//     images: [
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" },
//       { img: "/assets/images/fruit.jpg" }
//     ],
//     price: "October 1, 2023",
//     para: "Fall into autumn with our Apple celebration!",
//   },
//   {
//     title: "Mango Mania",
//     images: [
//       { img: "/assets/images/fruit2.jpg" },
//       { img: "/assets/images/fruit3.jpg" },
//       { img: "/assets/images/fruit.jpg" }
//     ],
//     price: "August 15, 2023",
//     para: "Go mad for mangoes at our tropical fruit festival!",
//   },
// ];
// export default function Home() {
//   const [selectedYear, setSelectedYear] = useState(list2324);
//   const [displayedYear, setDisplayedYear] = useState("2023 - 2024");

//   const handleYearChange = (key: string) => {
//     if (key === "list2425") {
//       setSelectedYear(list2425);
//       setDisplayedYear("2024 - 2025");
//     } else if (key === "list2324") {
//       setSelectedYear(list2324);
//       setDisplayedYear("2023 - 2024");
//     } else if (key === "list2223") {
//       setSelectedYear(list2223);
//       setDisplayedYear("2022 - 2023");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5 }}
//         className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-32 px-6"
//       >
//         <header className="text-center mb-16">
//           <motion.h1
//             initial={{ y: -50, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.2, duration: 0.5 }}
//             className="text-6xl font-bold text-sky-900 mb-6"
//           >
//             Our Events
//           </motion.h1>
//           <motion.div
//             initial={{ scaleX: 0 }}
//             animate={{ scaleX: 1 }}
//             transition={{ delay: 0.5, duration: 0.5 }}
//             className="w-24 h-1.5 bg-sky-500 mx-auto rounded-full"
//           ></motion.div>
//         </header>

//         <section className="relative mb-16">
//           <motion.h2
//             key={displayedYear}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3 }}
//             className="text-4xl font-semibold text-sky-800 text-center mb-8"
//           >
//             {displayedYear}
//           </motion.h2>
//           <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
//             <Dropdown>
//               <DropdownTrigger>
//                 <Button className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-3 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 shadow-lg">
//                   Select Year
//                 </Button>
//               </DropdownTrigger>
//               <DropdownMenu
//                 aria-label="Select Year"
//                 onAction={(key) => handleYearChange(key as string)}
//                 className="bg-white rounded-lg shadow-lg border border-gray-100"
//               >
//                 <DropdownItem key="list2425" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
//                   2024 - 2025
//                 </DropdownItem>
//                 <DropdownItem key="list2324" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
//                   2023 - 2024
//                 </DropdownItem>
//                 <DropdownItem key="list2223" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
//                   2022 - 2023
//                 </DropdownItem>
//               </DropdownMenu>
//             </Dropdown>
//           </div>
//         </section>

//         <AnimatePresence mode="wait">
//           <motion.section
//             key={displayedYear}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6"
//           >
//             <CardComponent items={selectedYear} />
//           </motion.section>
//         </AnimatePresence>
//       </motion.div>
//     </>
//   );
// }
"use client"
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';

interface Event {
  id: number;
  name: string;
  description: string;
  date: string;
  image: string;
}

const EventsParallaxPage = () => {
  const events: Event[] = Array.from({ length: 13 }, (_, i) => ({
    id: i + 1,
    name: `Event ${i + 1}`,
    description: `Exciting description for event ${i + 1} happening in 2025. This event will feature amazing experiences and unique opportunities.`,
    date: new Date(2025, i % 12, 15 + i).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
    }),
    image: '../public/thumbnail.png', // Replace with actual image path
  }));

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, -15]);

  return (
    <div className="h-screen overflow-x-auto bg-blue-200" ref={containerRef}>
      <div className="flex w-max">
        {events.map((event, index) => (
          <section
            key={event.id}
            className="relative h-screen w-screen flex items-center justify-center px-20"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-2 gap-16 items-center">
              <motion.div
                className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
                style={{ rotateX }}
              >
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-200/30 to-transparent" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8 text-white"
              >
                <span className="text-2xl font-light text-blue-900">
                  {event.date}
                </span>
                <h2 className="text-6xl font-bold text-blue-900">
                  {event.name}
                </h2>
                <p className="text-xl text-blue-800 leading-relaxed">
                  {event.description}
                </p>
                <button className="flex items-center gap-2 px-8 py-4 bg-white text-blue-900 rounded-full text-lg font-semibold hover:bg-blue-50 transition-colors">
                  Learn More
                  <ArrowUpRightIcon className="w-5 h-5" />
                </button>
              </motion.div>
            </div>

            <div className="absolute bottom-8 left-8 text-8xl font-bold text-blue-900/10">
              0{event.id}
            </div>
          </section>
        ))}
      </div>

      {/* Scroll Progress */}
      <motion.div
        className="fixed top-4 left-4 right-4 h-2 bg-white/20 rounded-full"
        style={{ scaleX: scrollYProgress }}
      />
      
      {/* Navigation Dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 space-y-4">
        {events.map((_, index) => (
          <motion.div
            key={index}
            className="w-3 h-3 rounded-full bg-white cursor-pointer"
            animate={{ scale: scrollYProgress.get() > index / events.length ? 1.2 : 1 }}
            whileHover={{ scale: 1.4 }}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsParallaxPage;