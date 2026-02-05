"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function PremiumServicesSolution() {
  const services = [
    {
      id: 1,
      title: "Manned Guarding",
      image: "/services/guards.jpg",
      description:
        "Professional security officers providing visible deterrence, access control, and on-site presence",
      ctaText: "Secure Your Premises",
      link: "/services/manned-guards",
    },
    {
      id: 2,
      title: "Event Security",
      image: "/services/event-security.jpg",
      description:
        "Licensed security personnel supporting crowd control, access management, and on-site safety for events, festivals, and temporary venues.",
      ctaText: "Secure Your Event",
      link: "/services/event-security",
    },
    {
      id: 3,
      title: "Construction Security",
      image: "/services/construction-security.jpg",
      description:
        "Security solutions designed to protect construction sites, materials, and equipment throughout all project phases.",
      ctaText: "Protect Your Site",
      link: "/services/construction-security",
    },
    {
      id: 4,
      title: "Temporary Staff Support",
      image: "/services/temporary-staff.jpg",
      description:
        "Flexible security staffing solutions for short-term projects, events, and operational peaks.",
      ctaText: "Get Support",
      link: "/services/temporary-staff",
    },

    {
      id: 5,
      title: "Canine Security",
      image: "/services/canine.jpg",
      description:
        "Trained security dogs handled by SIA-licensed personnel, operating under NASDU-recognised standards.",
      ctaText: "Learn More",
      link: "/services/canine-security",
    },

    {
      id: 6,
      title: "Mobile Patrols",
      image: "/services/mobile-patrol.jpg",
      description:
        "Mobile security patrols delivering scheduled and responsive site checks across multiple locations.",
      ctaText: "Get Protected",
      link: "/services/mobile-patrols",
    },

    {
      id: 7,
      title: "Cleaning & Staffing",
      image: "/services/cleaning.jpg",
      description:
        "Support staff assisting with site cleanliness, stewarding, and operational support.",
      ctaText: "Learn More",
      link: "/services/cleaning-staffing",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleCards, setVisibleCards] = useState(3); // Default to desktop view
  const timeoutRef = useRef(null);

  // Determine visible cards based on screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width < 640) { // Mobile
        setVisibleCards(1);
      } else if (width < 1024) { // Tablet
        setVisibleCards(2);
      } else { // Desktop
        setVisibleCards(3);
      }
    };

    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    
    return () => {
      window.removeEventListener('resize', updateVisibleCards);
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
      setCurrentIndex(Math.floor((services.length - 1) / visibleCards) * visibleCards);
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
      className="relative py-16 overflow-hidden bg-gradient-to-b from-gray-50 to-white"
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
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">
              Our Services
            </span>
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Premium <span className="text-[#ED1D2B]">Security Solutions</span>
          </h2>

          <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We take pride in being a reliable and trustworthy managed security
            service provider, offering advanced guarding solutions to guarantee
            your safety
          </p>
        </motion.div>

        {/* Services Slider */}
        <div className="relative overflow-hidden">
          {/* Slides Container */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleCards)}%)` }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={item}
                className={`w-full flex-shrink-0 px-2 ${visibleCards === 1 ? 'w-full' : visibleCards === 2 ? 'w-1/2' : 'w-1/3'}`}
              >
                <div className="service-card group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#ED1D2B]/30 h-full">
                  {/* Image with overlay */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} service`}
                      width={400}
                      height={224}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      priority={index === 0}
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#ED1D2B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Hover content */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <Link
                        href={service.link}
                        className="bg-white text-[#ED1D2B] px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        {service.ctaText}
                      </Link>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#ED1D2B] transition-colors duration-300">
                      <Link href={service.link}>{service.title}</Link>
                    </h4>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex justify-between items-center">
                      <Link
                        href={service.link}
                        className="text-[#ED1D2B] font-semibold text-sm hover:text-[#c01522] transition-colors duration-300 flex items-center"
                      >
                        Learn more
                        <svg
                          className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          ></path>
                        </svg>
                      </Link>

                      <div className="w-8 h-0.5 bg-[#ED1D2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(services.length / visibleCards) }).map(
              (_, pageIndex) => (
                <button
                  key={pageIndex}
                  onClick={() => goToSlide(pageIndex * visibleCards)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentIndex === pageIndex * visibleCards
                      ? "bg-[#ED1D2B] w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to page ${pageIndex + 1}`}
                />
              ),
            )}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-8 mb-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1D2B] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1D2B] focus:ring-offset-2 mr-4"
              aria-label="Previous service"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1D2B] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1D2B] focus:ring-offset-2"
              aria-label="Next service"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle background elements */}
      {/* <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div> */}
    </section>
  );
}
