'use client';

import { motion } from 'framer-motion';
import { FaShieldAlt } from 'react-icons/fa';

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="relative">
        {/* Main loading container with glass effect */}
        <div className="bg-black/30 backdrop-blur-lg border border-white/20 rounded-2xl p-10 flex flex-col items-center justify-center shadow-2xl">
          {/* Animated shield icon */}
          <motion.div
            className="mb-6"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              scale: { duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
            }}
          >
            <FaShieldAlt className="text-[#ED1C2A] text-5xl" />
          </motion.div>

          {/* Loading text with animation */}
          <motion.p
            className="text-white text-xl font-semibold"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            Loading Security Services...
          </motion.p>

          {/* Animated dots */}
          <div className="flex mt-4 space-x-2">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-3 h-3 bg-[#ED1C2A] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating security elements around the main container */}
        <motion.div
          className="absolute -top-6 -right-6 text-[#ED1C2A]"
          animate={{ 
            y: [-10, 10, -10],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FaShieldAlt className="text-2xl opacity-70" />
        </motion.div>

        <motion.div
          className="absolute -bottom-6 -left-6 text-[#ED1C2A]"
          animate={{ 
            y: [10, -10, 10],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ 
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FaShieldAlt className="text-2xl opacity-70" />
        </motion.div>
      </div>
    </div>
  );
}