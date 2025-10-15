// 'use client';

// import Image from 'next/image';
// import { useState, useCallback } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// interface CardItem {
//   title: string;
//   images: { img: string }[];
//   price: string;
//   para: string;
// }

// interface CardComponentProps {
//   items: CardItem[];
// }

// const CardComponent: React.FC<CardComponentProps> = ({ items }) => {
//   return (
//     <>
//       {items.map((item, index) => (
//         <Card key={index} {...item} />
//       ))}
//     </>
//   );
// };

// const Card: React.FC<CardItem> = ({ title, images, price, para }) => {
//   const [currentImage, setCurrentImage] = useState(0);

//   const nextImage = useCallback(() => {
//     setCurrentImage((prev) => (prev + 1) % images.length);
//   }, [images.length]);

//   const prevImage = useCallback(() => {
//     setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
//   }, [images.length]);

//   return (
//     <motion.div 
//       className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-100 hover:shadow-lg w-full max-w-xs mx-auto"
//       whileHover={{ scale: 1.03 }}
//       transition={{ type: "spring", stiffness: 100 }}
//     >
//       <div className="relative h-48">
//         <AnimatePresence initial={false}>
//           <motion.div
//             key={currentImage}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//             className="absolute top-0 left-0 w-full h-full"
//           >
//             <Image
//               src={images[currentImage].img}
//               alt={`${title} - Image ${currentImage + 1}`}
//               layout="fill"
//               objectFit="cover"
//             />
//           </motion.div>
//         </AnimatePresence>
//         <button
//           onClick={prevImage}
//           className="absolute left-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full z-10 hover:bg-opacity-75 transition-all duration-300 text-sm"
//           aria-label="Previous image"
//         >
//           &#10094;
//         </button>
//         <button
//           onClick={nextImage}
//           className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full z-10 hover:bg-opacity-75 transition-all duration-300 text-sm"
//           aria-label="Next image"
//         >
//           &#10095;
//         </button>
//         <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-1">
//           {images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentImage(index)}
//               className={`w-1.5 h-1.5 rounded-full ${
//                 index === currentImage ? 'bg-white' : 'bg-gray-400'
//               }`}
//               aria-label={`Go to image ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//       <div className="p-6 text-center">
//         <h3 className="text-xl font-semibold text-sky-800 mb-1">{title}</h3>
//         <p className="text-sky-600 font-bold mb-2 text-sm">{price}</p>
//         <p className="text-gray-600 text-sm">{para}</p>
//       </div>
//     </motion.div>
//   );
// };

// export default CardComponent;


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
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 w-full max-w-sm mx-auto"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="relative h-64">
        <AnimatePresence initial={false} mode="wait">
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
              className="rounded-t-xl"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10 hover:bg-black/75 transition-all duration-300"
          aria-label="Previous image"
        >
          &#10094;
        </button>
        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full z-10 hover:bg-black/75 transition-all duration-300"
          aria-label="Next image"
        >
          &#10095;
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImage ? 'bg-white scale-125' : 'bg-gray-400'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 text-center bg-gradient-to-r from-[#f5f3ed] to-[#e8e2d1]">
        <h3 className="text-2xl font-bold text-sky-900 mb-2">{title}</h3>
        <p className="text-sky-700 font-semibold mb-3">{price}</p>
        <p className="text-gray-700 text-sm">{para}</p>
      </div>
    </motion.div>
  );
};

export default CardComponent;






