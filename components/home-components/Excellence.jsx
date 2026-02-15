'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FaPlay, FaShieldAlt, FaClock, FaMapMarkedAlt, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Excellence() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section className="relative py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>
      {/* <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-white to-[#ED1D2B] opacity-20"></div> */}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* LEFT - ENHANCED TEXT CONTENT WITH TRUST BADGES */}
          <motion.div 
            variants={item}
            className="order-2 lg:order-1 space-y-8"
          >
            <div className="max-w-2xl">
              {/* Enhanced heading with premium styling */}
              <div className="mb-8">
                <div className="inline-flex items-center justify-center mb-4">
                  <div className="w-8 sm:w-12 h-0.5 bg-[#ED1D2B]"></div>
                  <span className="mx-2 sm:mx-3 text-[#ED1D2B] text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center whitespace-nowrap">
                     {/* 21 Years of Excellence */}
                     Who We Are
                  </span>
                  <div className="w-8 sm:w-12 h-0.5 bg-[#ED1D2B]"></div>
                </div>
                
                <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 leading-tight">
                  <span className="text-[#ED1D2B]">Wise-K9 </span>is a trusted UK security services provider with high standards for quality control.
                </h3>

                {/* <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
                  We Have <span className="text-[#ED1D2B]">21 Years</span><br className="hidden sm:block" />
                  of Security Excellence
                </h2> */}
              </div>

              <p className="text-base lg:text-md text-gray-700 mb-6 leading-relaxed">
                
              <Link href={"/"} className="text-[#ED1D2B] font-semibold">Wise-K9 </Link>operates across multiple industry sectors within the UK, delivering business security services aligned with SIA requirements. Our security operations focus on site safety, access control, and risk management across varied environments. All services are carried out by trained security personnel working in accordance with UK regulatory standards and established procedures. We apply an integrated security approach that combines appropriate technology with the experience of SIA-licensed professionals to support consistent and compliant service delivery. Please <Link href={"/services"} className="text-[#ED1D2B]">visit our services</Link> page to see the range of services we provide.
              </p>

              {/* Enhanced Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
                {[
                  { icon: FaShieldAlt, title: 'SIA Licensed', subtitle: 'Fully certified', color: 'bg-[#ED1D2B]' },
                  { icon: FaClock, title: '24/7 Service', subtitle: 'Always available', color: 'bg-[#ED1D2B]' },
                  { icon: FaMapMarkedAlt, title: 'Nationwide', subtitle: 'UK coverage', color: 'bg-[#ED1D2B]' }
                ].map((badge, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="flex items-center space-x-3 p-3 sm:p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                  >
                    <div className={`${badge.color} p-2 sm:p-3 rounded-full text-white flex-shrink-0`}>
                      <badge.icon className="text-base sm:text-lg" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] sm:text-sm font-bold text-gray-900 flex-shrink-0">{badge.title}</div>
                      <div className="text-[10px] text-gray-600 flex-shrink-0">{badge.subtitle}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/services"
                className="group relative inline-flex items-center bg-gradient-to-r from-[#ED1D2B] to-[#c01522] hover:from-[#c01522] hover:to-[#a0101c] text-white font-bold text-sm sm:text-base lg:text-md py-3 sm:py-4 px-6 sm:px-7 lg:px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">
                  Explore our services
                  {/* Contact Us Today */}
                </span>
                <span className="ml-2 sm:ml-3 relative z-10 group-hover:translate-x-2 transition-transform duration-300">→</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ED1D2B] to-[#c01522] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT - PREMIUM IMAGE SECTION */}
          <motion.div 
            variants={item}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative px-4 sm:px-0">
              {/* Premium Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                <Image
                  src="/common/customSecurity.jpg"
                  alt="Wise-K9 Professional Security Team in Action"
                  width={600}
                  height={400}
                  className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />

                {/* Premium overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                
                {/* Premium Play Button */}
                {/* <a
                  href="https://www.youtube.com/watch?v=G_G8SdXktHg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                  aria-label="Watch our security services video"
                >
                  <div className="relative group/play">
                    <div className="absolute inset-0 bg-[#ED1D2B] rounded-full opacity-20 animate-ping scale-150"></div>
                    <div className="relative bg-white/90 backdrop-blur-sm p-4 sm:p-6 rounded-full shadow-2xl transition-all duration-300 group-hover/play:scale-110 group-hover/play:shadow-red-500/30">
                      <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-[#ED1D2B] rounded-full">
                        <FaPlay className="text-white text-xs sm:text-sm ml-1" />
                      </div>
                    </div>
                  </div>
                </a> */}
                
                {/* Premium corner accents */}
                <div className="absolute top-4 left-4 w-12 sm:w-16 h-1 bg-gradient-to-r from-[#ED1D2B] to-white rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-12 sm:w-16 h-1 bg-gradient-to-l from-[#ED1D2B] to-white rounded-full"></div>
              </div>

              {/* Decorative premium elements - Hidden on mobile */}
              <div className="hidden sm:block absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#ED1D2B]/10 to-white/10 rounded-full blur-xl -z-10"></div>
              <div className="hidden sm:block absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-tr from-[#ED1D2B]/10 to-white/10 rounded-full blur-xl -z-10"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}