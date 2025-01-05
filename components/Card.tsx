'use client';

import Image from 'next/image';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CardItem {
  title: string;
  images: { img: string }[];
  price: string;
  para: string;
}

interface CardComponentProps {
  items: CardItem[];
}

const CardComponent: React.FC<CardComponentProps> = ({ items }) => {
  return (
    <>
      {items.map((item, index) => (
        <Card key={index} {...item} />
      ))}
    </>
  );
};

const Card: React.FC<CardItem> = ({ title, images, price, para }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-100 hover:shadow-lg w-full max-w-xs mx-auto"
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="relative h-48">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 w-full h-full"
          >
            <Image
              src={images[currentImage].img}
              alt={`${title} - Image ${currentImage + 1}`}
              layout="fill"
              objectFit="cover"
            />
          </motion.div>
        </AnimatePresence>
        <button
          onClick={prevImage}
          className="absolute left-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full z-10 hover:bg-opacity-75 transition-all duration-300 text-sm"
          aria-label="Previous image"
        >
          &#10094;
        </button>
        <button
          onClick={nextImage}
          className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full z-10 hover:bg-opacity-75 transition-all duration-300 text-sm"
          aria-label="Next image"
        >
          &#10095;
        </button>
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-1.5 h-1.5 rounded-full ${
                index === currentImage ? 'bg-white' : 'bg-gray-400'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-semibold text-sky-800 mb-1">{title}</h3>
        <p className="text-sky-600 font-bold mb-2 text-sm">{price}</p>
        <p className="text-gray-600 text-sm">{para}</p>
      </div>
    </motion.div>
  );
};

export default CardComponent;









