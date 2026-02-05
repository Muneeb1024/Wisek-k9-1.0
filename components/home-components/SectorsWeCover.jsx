'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaHardHat, FaWarehouse, FaShoppingCart, FaUniversity, FaHome, FaHotel, FaHospital, FaPlane, FaUserCircle, FaGraduationCap, FaTree, FaParking, FaBuilding, FaSwimmingPool, FaIndustry, FaLock, FaShippingFast } from 'react-icons/fa'

export default function SectorsWeCover() {
  const sectors = [
    { id: 1, name: 'Construction Security', icon: FaHardHat, image: '/sectors/construction-security.jpg' },
    { id: 2, name: 'Warehouse Security', icon: FaWarehouse, image: '/sectors/warehouse-security.jpg' },
    { id: 3, name: 'Retail Security', icon: FaShoppingCart, image: '/sectors/retail-security.jpg' },
    { id: 4, name: 'Student Accommodation Security', icon: FaUniversity, image: '/sectors/student-accommodation-security.jpg' },
    { id: 5, name: 'Gatehouse Security', icon: FaHome, image: '/sectors/gatehouse-security.jpg' },
    { id: 6, name: 'Hotel Security', icon: FaHotel, image: '/sectors/hotel-security.jpg' },
    { id: 7, name: 'Care Home Security', icon: FaHospital, image: '/sectors/care-home-security.jpg' },
    { id: 8, name: 'Airport Security', icon: FaPlane, image: '/sectors/airport-security.jpg' },
    { id: 9, name: 'Concierge Security', icon: FaUserCircle, image: '/sectors/concierge-security.jpg' },
    { id: 10, name: 'University Security', icon: FaGraduationCap, image: '/sectors/university-security.jpg' },
    { id: 11, name: 'Holiday Park Security', icon: FaTree, image: '/sectors/holiday-park-security.jpg' },
    { id: 12, name: 'Car Park Security', icon: FaParking, image: '/sectors/car-park-security.jpg' },
    { id: 13, name: 'Public Sector Security', icon: FaBuilding, image: '/sectors/public-sector-security.jpg' },
    { id: 14, name: 'Leisure Services Security', icon: FaSwimmingPool, image: '/sectors/leisure-services-security.jpg' },
    { id: 15, name: 'Business Park Security', icon: FaBuilding, image: '/sectors/business-park-security.jpg' },
    { id: 16, name: 'Factory Security', icon: FaIndustry, image: '/sectors/factory-security.jpg' },
    { id: 17, name: 'Vacant Property Security', icon: FaLock, image: '/sectors/vacant-property-security.jpg' },
    { id: 18, name: 'Logistics Security', icon: FaShippingFast, image: '/sectors/logistics-security.jpg' },
  ]

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleCards, setVisibleCards] = useState(4); // Default to desktop view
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
        setVisibleCards(4);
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
    if (nextIndex >= sectors.length) {
      setCurrentIndex(0); // Loop back to start
    } else {
      setCurrentIndex(nextIndex);
    }
  };

  const handlePrev = () => {
    if (currentIndex === 0) {
      // If at the start, go to the last possible starting index
      setCurrentIndex(Math.floor((sectors.length - 1) / visibleCards) * visibleCards);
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
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  }

  return (
    <section 
      className="relative py-16 overflow-hidden bg-gradient-to-b from-gray-50 to-white"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sector Headings */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">Our Sectors</span>
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Sectors <span className="text-[#ED1D2B]">We Cover</span>
          </h2>

          <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Each sector is assessed individually to determine the most effective security approach.
          </p>
        </motion.div>

        {/* Sectors Slider */}
        <div className="relative overflow-hidden">
          {/* Slides Container */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleCards)}%)` }}
          >
            {sectors.map((sector, index) => (
              <motion.div
                key={sector.id}
                variants={item}
                className={`w-full flex-shrink-0 px-2 ${visibleCards === 1 ? 'w-full' : visibleCards === 2 ? 'w-1/2' : 'w-1/4'}`}
              >
                <div className="sector-card group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#ED1D2B]/30 h-64">
                  {/* Background Image */}
                  <div 
                    className="w-full h-32 bg-cover bg-center relative"
                    style={{ backgroundImage: `url(${sector.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#ED1D2B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="bg-white text-[#ED1D2B] p-4 rounded-full shadow-lg">
                        <sector.icon className="w-8 h-8" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h4 className="text-lg font-bold text-gray-900 text-center group-hover:text-[#ED1D2B] transition-colors duration-300">
                      {sector.name}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(sectors.length / visibleCards) }).map((_, pageIndex) => (
              <button
                key={pageIndex}
                onClick={() => goToSlide(pageIndex * visibleCards)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === pageIndex * visibleCards ? 'bg-[#ED1D2B] w-6' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${pageIndex + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-8 mb-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1D2B] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1D2B] focus:ring-offset-2 mr-4"
              aria-label="Previous sector"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>

            <button
              onClick={handleNext}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#ED1D2B] hover:bg-[#c01522] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ED1D2B] focus:ring-offset-2"
              aria-label="Next sector"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Center CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link href="/sectors">
            <button className="relative inline-flex items-center justify-center bg-[#ED1D2B] hover:bg-[#c01522] text-white px-8 py-4 rounded-full font-bold text-md shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group overflow-hidden">
              <span className="relative z-10">View All Sectors</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ED1D2B] to-[#c01522] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Subtle background elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
    </section>
  )
}