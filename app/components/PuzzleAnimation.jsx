'use client'
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TextMosaicAnimation = ({ members }) => {
  const [isComplete, setIsComplete] = useState(false);
  
  // Define the positions for each image to form "RC SPIT"
  // Each position represents a "pixel" in our text mosaic
  const textPositions = [
    // R
    [0,0], [0,1], [0,2], [0,3],
    [1,0], [1,3],
    [2,0], [2,1], [2,2],
    [3,0], [3,2], [3,3],
    // C
    [0,5], [0,6], [0,7],
    [1,5],
    [2,5],
    [3,5], [3,6], [3,7],
    // S
    [0,9], [0,10], [0,11],
    [1,9],
    [2,10], [2,11],
    [3,9], [3,10], [3,11],
    // P
    [0,13], [0,14], [0,15],
    [1,13], [1,15],
    [2,13], [2,14],
    [3,13],
    // I
    [0,17], [0,18], [0,19],
    [1,18],
    [2,18],
    [3,17], [3,18], [3,19],
    // T
    [0,21], [0,22], [0,23],
    [1,22],
    [2,22],
    [3,22],
  ].map(([row, col]) => ({
    x: col * 40,
    y: row * 40
  }));

  // Calculate random starting positions outside the viewport
  const startPositions = members.slice(0, textPositions.length).map(() => ({
    x: (Math.random() - 0.5) ,
    y: (Math.random() - 0.5) 
  }));

  return (
    <div className=" pt-32 relative overflow-hidden flex items-center justify-center">
      <div className="relative w-[960px] h-[160px]">
        {members.slice(0, textPositions.length).map((member, index) => (
          <motion.div
            key={member.name}
            className="absolute w-10 h-10 rounded-lg overflow-hidden"
            initial={{ 
              x: startPositions[index].x,
              y: startPositions[index].y,
              rotate: Math.random() * 360,
              opacity: 0,
              scale: 0
            }}
            animate={{ 
              x: textPositions[index].x,
              y: textPositions[index].y,
              rotate: 0,
              opacity: 1,
              scale: 1
            }}
            transition={{ 
              duration: 1.5,
              delay: index * 0.05,
              type: "spring",
              stiffness: 100,
              damping: 12
            }}
            onAnimationComplete={() => {
              if (index === textPositions.length - 1) {
                setIsComplete(true);
              }
            }}
          >
            <img 
              src={member.image} 
              alt={member.name}
              className="w-full h-full object-cover"
            />
            {/* Hover effect */}
            <motion.div
              className="absolute inset-0 bg-black/60 opacity-0 flex items-center justify-center text-white text-[8px] text-center p-1"
              whileHover={{ opacity: 1 }}
            >
              {member.name}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Message that appears after animation */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: isComplete ? 1 : 0,
          y: isComplete ? 0 : 20
        }}
        transition={{ duration: 1, delay: 2 }}
      >
      
      </motion.div>
    </div>
  );
};

export default TextMosaicAnimation;