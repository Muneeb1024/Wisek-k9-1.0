"use client";

import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function AccreditationsSlider() {
  const accreditations = [
    {
      id: 1,
      title: "SIA Approved Contractor",
      image: "/accreditation/accreditation1.png",
      link: "#"
    },
    {
      id: 2,
      title: "ISO 9001:2015 Certified",
      image: "/accreditation/accreditation2.png",
      link: "#"
    },
    {
      id: 3,
      title: "ISO 14001:2015 Certified",
      image: "/accreditation/accreditation3.png",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/02/cop-certf.pdf"
    },
    {
      id: 4,
      title: "COP 119:2025 Accredited",
      image: "/accreditation/accreditation4.png",
      link: "http://localhost:3000/accreditations4"
    },
    {
      id: 5,
      title: "SafeContractor Approved",
      image: "/accreditation/accreditation5.png",
      link: "http://localhost:3000/accreditations5"
    },
    {
      id: 6,
      title: "Disability Confident Employer",
      image: "/accreditation/accreditation6.png",
      link: "http://localhost:3000/accreditations6"
    },
    {
      id: 7,
      title: "NASDU Associate Member",
      image: "/accreditation/accreditation7.png",
      link: "http://localhost:3000/accreditations7"
    },
    {
      id: 8,
      title: "Construction Gold Member",
      image: "/accreditation/accreditation8.png",
      link: "http://localhost:3000/accreditations8"
    },
    {
      id: 9,
      title: "ICO Accredited Member",
      image: "/accreditation/accreditation9.png",
      link: "http://localhost:3000/accreditations9"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(1); // Default for mobile

  useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth >= 1024) { // lg: 3 items
        setItemsPerSlide(3);
      } else if (window.innerWidth >= 768) { // md: 2 items
        setItemsPerSlide(2);
      } else { // sm: 1 item
        setItemsPerSlide(1);
      }
    };

    // Set initial value
    updateItemsPerSlide();

    // Add event listener
    window.addEventListener('resize', updateItemsPerSlide);

    // Cleanup
    return () => window.removeEventListener('resize', updateItemsPerSlide);
  }, []);

  // Calculate number of slides based on items per slide
  const totalSlides = Math.ceil(accreditations.length / itemsPerSlide);

  const goToNext = () => {
    setCurrentSlide(prev => (prev + 1) % totalSlides);
  };

  const goToPrevious = () => {
    setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Calculate which accreditations to show in the current slide
  const startIndex = currentSlide * itemsPerSlide;
  const endIndex = Math.min(startIndex + itemsPerSlide, accreditations.length);
  const currentAccreditations = accreditations.slice(startIndex, endIndex);

  return (
    <div className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Our <span className="text-[#ED1C2A]">Certifications</span> & Accreditations
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We maintain the highest industry standards through recognized certifications and accreditations
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div className="flex transition-transform duration-500 ease-in-out"
                 style={{ transform: `translateX(-${currentSlide * (100 / totalSlides)}%)` }}>
              {Array.from({ length: totalSlides }).map((_, slideIndex) => {
                const startIdx = slideIndex * itemsPerSlide;
                const endIdx = Math.min(startIdx + itemsPerSlide, accreditations.length);
                const slideAccreditations = accreditations.slice(startIdx, endIdx);

                return (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className={`grid gap-6 ${
                      itemsPerSlide === 3 ? 'grid-cols-3' :
                      itemsPerSlide === 2 ? 'grid-cols-2' :
                      'grid-cols-1'
                    }`}>
                      {slideAccreditations.map((accreditation) => (
                        <div
                          key={accreditation.id}
                          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex items-center justify-center p-6"
                        >
                          <a
                            href={accreditation.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full h-full flex items-center justify-center"
                          >
                            <div className="flex flex-col items-center">
                              <img
                                src={accreditation.image}
                                alt={`${accreditation.title} logo`}
                                className="max-h-16 object-contain mx-auto"
                              />
                              <p className="mt-3 text-xs font-medium text-gray-900 text-center">{accreditation.title}</p>
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentSlide ? 'bg-[#ED1C2A]' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Slider Controls - Below the slider */}
          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={goToPrevious}
              className="bg-white hover:bg-gray-100 text-[#ED1C2A] p-3 rounded-full shadow-md transition-all duration-300"
              aria-label="Previous accreditation"
            >
              <FaArrowLeft />
            </button>
            <button
              onClick={goToNext}
              className="bg-white hover:bg-gray-100 text-[#ED1C2A] p-3 rounded-full shadow-md transition-all duration-300"
              aria-label="Next accreditation"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}