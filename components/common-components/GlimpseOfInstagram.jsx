"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function PremiumServicesSolution() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleCards, setVisibleCards] = useState(3); // Default to desktop view
  const timeoutRef = useRef(null);

  // Determine visible cards based on screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // Mobile
        setVisibleCards(1);
      } else if (width < 1024) {
        // Tablet
        setVisibleCards(2);
      } else {
        // Desktop
        setVisibleCards(3);
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || visibleCards === 0) return;

    timeoutRef.current = setTimeout(() => {
      handleNext();
    }, 5000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex, isAutoPlaying, visibleCards]);

  const handleNext = () => {
    const nextIndex = currentIndex + visibleCards;
    if (nextIndex >= services.length) {
      setCurrentIndex(0); // Loop back to start
    } else {
      setCurrentIndex(nextIndex);
    }
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      // If at the start, go to the last possible starting index
      setCurrentIndex(
        Math.floor((services.length - 1) / visibleCards) * visibleCards,
      );
    } else {
      setCurrentIndex(Math.max(currentIndex - visibleCards, 0));
    }
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      className="relative pt-16 overflow-hidden bg-gradient-to-b from-gray-50 to-white"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Premium Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 leading-tight">
            Glimpses <span className="text-[#ED1D2B]">Of Instagram</span>
          </h2>

{/* <!-- Elfsight Instagram Feed | Untitled Instagram Feed --> */}
<script src="https://elfsightcdn.com/platform.js" async></script>
<div class="elfsight-app-e8561a0f-48d8-42d5-9c09-80807f8c1cfe" data-elfsight-app-lazy></div>

          {/* <!-- Elfsight Instagram Feed | Untitled Instagram Feed --> */}
          {/* <script src="https://elfsightcdn.com/platform.js" async></script>
          <div
            className="elfsight-app-005641b6-60b6-4238-b19e-dd199e558624"
            data-elfsight-app-lazy
          ></div> */}
        </motion.div>
      </div>

      {/* Subtle background elements */}
      {/* <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div> */}
    </section>
  );
}
