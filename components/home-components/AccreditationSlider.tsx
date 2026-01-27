"use client";

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AccreditationsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef(null);

  // 9 Accreditation cards with dummy data
  const accreditations = [
    {
      id: 1,
      image: "/accreditation/accreditation1.png",
      alt: "Accreditation 1",
      link: "#"
    },
    {
      id: 2,
      image: "/accreditation/accreditation2.png",
      alt: "Accreditation 2",
      link: "#"
    },
    {
      id: 3,
      image: "/accreditation/accreditation3.png",
      alt: "Accreditation 3",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/02/cop-certf.pdf"
    },
    {
      id: 4,
      image: "/accreditation/accreditation4.png",
      alt: "Accreditation 4",
      link: "#accreditation-4"
    },
    {
      id: 5,
      image: "/accreditation/accreditation5.png",
      alt: "Accreditation 5",
      link: "#accreditation-5"
    },
    {
      id: 6,
      image: "/accreditation/accreditation6.png",
      alt: "Accreditation 6",
      link: "#"
    },
    {
      id: 7,
      image: "/accreditation/accreditation7.png",
      alt: "Accreditation 7",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-9001-ASCB.pdf"
    },
    {
      id: 8,
      image: "/accreditation/accreditation8.png",
      alt: "Accreditation 8",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-14001-ASCB.pdf"
    },
    {
      id: 9,
      image: "/accreditation/accreditation9.png",
      alt: "Accreditation 9",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/08/SC_Certificate.pdf"
    }
  ];

  const totalSlides = accreditations.length;

  // Auto-scroll every 4 seconds
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      handleNext();
    }, 4000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <div className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          {/* Certification Label */}
          <div className="flex items-center justify-center mb-4">
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
            <span className="mx-4 text-[#ED1C2A] font-semibold text-sm md:text-base tracking-widest uppercase">
              Certifications
            </span>
            <div className="h-px w-12 md:w-16 bg-[#ED1C2A]"></div>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Our <span className="text-[#ED1C2A]">Accreditations</span>
          </h2>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Recognized by industry leaders for our commitment to excellence and professional standards
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
              }}
            >
              {accreditations.map((accreditation) => (
                <div
                  key={accreditation.id}
                  className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3 md:px-4"
                >
                  <a
                    href={accreditation.link}
                    className="block bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 md:p-10 h-48 md:h-56 flex items-center justify-center group border border-gray-100"
                  >
                    <img
                      src={accreditation.image}
                      alt={accreditation.alt}
                      className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8 md:mt-12">
            <button
              onClick={handlePrev}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1C2A] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1C2A] focus:ring-offset-2"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2.5} />
            </button>

            <button
              onClick={handleNext}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1C2A] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1C2A] focus:ring-offset-2"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2.5} />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {accreditations.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'bg-[#ED1C2A] w-3 h-3'
                    : 'bg-gray-300 hover:bg-gray-400 w-2 h-2'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}