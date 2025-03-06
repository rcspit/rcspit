'use client';

import { useState } from "react";
import CardComponent from "@/components/Card";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from "@nextui-org/react";
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from "../landing-page/Navbar";

const list2425 = [
  {
    title: "Orange Festival",
    images: [
      { img: "/assets/images/fruit3.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit.jpg" }
    ],
    price: "May 15, 2025",
    para: "Join us for a celebration of citrus at our annual Orange Festival!",
  },
  {
    title: "Banana Bonanza",
    images: [
      { img: "/assets/images/fruit3.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit.jpg" }
    ],
    price: "August 20, 2025",
    para: "Go bananas at our tropical fruit extravaganza!",
  },
  {
    title: "Raspberry Rave",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "July 10, 2024",
    para: "Experience the berry best at our Raspberry Rave event!",
  },
  {
    title: "Strawberry Soiree",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "June 5, 2024",
    para: "Indulge in sweet strawberries at our annual Soiree!",
  },
  {
    title: "Raspberry Rave",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "July 10, 2024",
    para: "Experience the berry best at our Raspberry Rave event!",
  },
  {
    title: "Strawberry Soiree",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "June 5, 2024",
    para: "Indulge in sweet strawberries at our annual Soiree!",
  }
];

const list2324 = [
  {
    title: "Raspberry Rave",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "July 10, 2024",
    para: "Experience the berry best at our Raspberry Rave event!",
  },
  {
    title: "Strawberry Soiree",
    images: [
      { img: "/assets/images/fruit.jpg" },
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" }
    ],
    price: "June 5, 2024",
    para: "Indulge in sweet strawberries at our annual Soiree!",
  },
];

const list2223 = [
  {
    title: "Apple Autumn",
    images: [
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" },
      { img: "/assets/images/fruit.jpg" }
    ],
    price: "October 1, 2023",
    para: "Fall into autumn with our Apple celebration!",
  },
  {
    title: "Mango Mania",
    images: [
      { img: "/assets/images/fruit2.jpg" },
      { img: "/assets/images/fruit3.jpg" },
      { img: "/assets/images/fruit.jpg" }
    ],
    price: "August 15, 2023",
    para: "Go mad for mangoes at our tropical fruit festival!",
  },
];
export default function Home() {
  const [selectedYear, setSelectedYear] = useState(list2324);
  const [displayedYear, setDisplayedYear] = useState("2023 - 2024");

  const handleYearChange = (key: string) => {
    if (key === "list2425") {
      setSelectedYear(list2425);
      setDisplayedYear("2024 - 2025");
    } else if (key === "list2324") {
      setSelectedYear(list2324);
      setDisplayedYear("2023 - 2024");
    } else if (key === "list2223") {
      setSelectedYear(list2223);
      setDisplayedYear("2022 - 2023");
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-32 px-6"
      >
        <header className="text-center mb-16">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-6xl font-bold text-sky-900 mb-6"
          >
            Our Events
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="w-24 h-1.5 bg-sky-500 mx-auto rounded-full"
          ></motion.div>
        </header>

        <section className="relative mb-16">
          <motion.h2
            key={displayedYear}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl font-semibold text-sky-800 text-center mb-8"
          >
            {displayedYear}
          </motion.h2>
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
            <Dropdown>
              <DropdownTrigger>
                <Button className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-8 py-3 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 shadow-lg">
                  Select Year
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Select Year"
                onAction={(key) => handleYearChange(key as string)}
                className="bg-white rounded-lg shadow-lg border border-gray-100"
              >
                <DropdownItem key="list2425" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
                  2024 - 2025
                </DropdownItem>
                <DropdownItem key="list2324" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
                  2023 - 2024
                </DropdownItem>
                <DropdownItem key="list2223" className="hover:bg-sky-100 text-sky-800 py-3 px-6 text-lg">
                  2022 - 2023
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </section>

        <AnimatePresence mode="wait">
          <motion.section
            key={displayedYear}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6"
          >
            <CardComponent items={selectedYear} />
          </motion.section>
        </AnimatePresence>
      </motion.div>
    </>
  );
}