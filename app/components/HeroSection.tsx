"use client"

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useImageGallery } from '../hooks/useImageGallery'

const ImageHeroSection = () => {
  const { images, randomIndex } = useImageGallery(27, 9)

  return (
    <div className="relative w-full h-screen overflow-hidden top-16">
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
                key={index === randomIndex ? 'random' : 'static'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={index === randomIndex ? images[Math.floor(Math.random() * images.length)] : src}
                  alt={`Image ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 hover:opacity-0"></div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 px-6 py-3 bg-black bg-opacity-70 rounded-lg shadow-2xl border-2 border-white border-opacity-30">
            Rotaract Club of SPIT
          </h1>
          <p className="text-xl md:text-2xl text-white px-4 py-2 bg-black bg-opacity-60 rounded-lg shadow-xl border border-white border-opacity-20">
            Empowering Youth, Serving Community
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default ImageHeroSection
