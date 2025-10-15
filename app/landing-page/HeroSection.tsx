"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useImageGallery } from "../hooks/useImageGallery";
import HeroSectionTextHover from "@/components/animata/hero/hero-section-text-hover";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

const ImageHeroSection = () => {
  // Local Button component with typing
  const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
    return (
      <button
        className={`px-4 py-2 text-white font-semibold rounded-md transition-colors ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  const { images, randomIndex } = useImageGallery(27, 9);
  const [text, setText] = useState("");
  const fullText = "Rotaract Club of SPIT\nEmpowering Youth, Serving Community";
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const formatText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, index) => (
      <span
        key={index}
        className={
          index === 0 ? "text-5xl md:text-6xl font-bold" : "text-2xl md:text-3xl"
        }
      >
        {line.split(" ").map((word, i) => (
          <span
            key={i}
            className={word === "Rotaract" ? "text-[#7d6d52]" : "text-white"}
          >
            {word}{" "}
          </span>
        ))}
        {index < lines.length - 1 && <br />}
      </span>
    ));
  };
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="grid grid-cols-3 grid-rows-3 h-full gap-1">
        {images.slice(0, 9).map((src, index) => (
          <motion.div
            key={index}
            className="relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <AnimatePresence>
              <motion.div
                key={index === randomIndex ? "random" : "static"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={
                    index === randomIndex
                      ? images[Math.floor(Math.random() * images.length)]
                      : src
                  }
                  alt={`Image ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 hover:opacity-0"></div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center mt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-white mb-4 px-6 py-3 ">
            {formatText(text)}
            <span className="animate-pulse text-sky-300">|</span>
          </h1>
          {/* <Button className="bg-sky-500 hover:bg-sky-600 text-lg mt-4">
            Learn More
          </Button> */}
          <HeroSectionTextHover/>
           {/* <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#5f5239] text-white rounded-full font-medium text-lg shadow-lg hover:bg-[#4a3d2a] transition-colors"
            >
              Join Us
            </motion.button> */}
        </motion.div>
      </div>
    </div>
  );
};

export default ImageHeroSection;
