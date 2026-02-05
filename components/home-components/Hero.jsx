"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaShieldAlt,
  FaClock,
  FaMapMarkedAlt,
  FaBuilding,
  FaHardHat,
  FaUsers,
} from "react-icons/fa";

export default function PremiumHero() {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const item = {
    hidden: { y: shouldReduceMotion ? 0 : 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: shouldReduceMotion ? "tween" : "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="premium-hero"
      className="relative min-h-[calc(100vh-120px)] sm:min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-120px)] lg:min-h-[calc(100vh-120px)] xl:min-h-[calc(100vh-120px)] flex items-center justify-center overflow-hidden"
      aria-label="Premium Hero Section"
    >
      {/* Background Video with Premium Effects */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          poster="/common/homebannervideo.mp4"
          aria-label="Security services background video"
        >
          <source src="/common/homebannervideo.mp4" type="video/mp4" />
        </video>

        {/* Premium gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Animated background elements */}
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-48 sm:w-72 h-48 sm:h-72 bg-[#ED1D2B]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-64 sm:w-96 h-64 sm:h-96 bg-[#ED1D2B]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6 sm:space-y-8 h-full flex flex-col justify-center"
        >
          {/* Trust Tagline with Premium Animation */}
          <motion.div variants={item} className="inline-block">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block px-4 py-1.5 bg-gradient-to-r from-[#ED1D2B] to-[#c01522] text-white text-xs sm:text-sm font-bold tracking-widest uppercase rounded-full shadow-lg"
            >
              Security You Can Trust
            </motion.span>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={item} className="space-y-3 sm:space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight tracking-tight">
              <span className="block">
                Trusted and Licensed Operatives Securing
              </span>

              <span className="block bg-gradient-to-r from-[#ED1D2B] to-[#c01522] bg-clip-text text-transparent">
                Premises Personnel & Assets
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div variants={item} className="max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto">
            <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto leading-relaxed font-light">
              {/* Trusted nationwide security officers delivering proactive protection for retail,
              corporate, construction, healthcare, and public sectors. */}
              Wise-K9 provides a comprehensive range of business security
              solutions, delivering 24/7 reliable and high-quality security
              services across the UK to the commercial, industrial, private, and
              public sectors.
            </p>
          </motion.div>

          {/* Premium Trust Badges */}
          <motion.div
            variants={item}
            className="flex flex-wrap justify-center gap-2 xs:gap-3 sm:gap-4 mt-6"
          >
            {[
              { icon: FaShieldAlt, label: "Fully SIA Licensed", delay: 0.1 },
              { icon: FaMapMarkedAlt, label: "87% UK Coverage", delay: 0.2 },
              { icon: FaClock, label: "24/7 Availability", delay: 0.3 },
              // { icon: FaBuilding, label: "Corporate Security", delay: 0.4 },
              // { icon: FaHardHat, label: "Construction Security", delay: 0.5 },
              // { icon: FaUsers, label: "Event Security", delay: 0.6 },
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + badge.delay, duration: 0.6 }}
                className="flex items-center gap-1 sm:gap-1.5 md:gap-2 text-white group"
              >
                <motion.div
                  className="w-6 xs:w-7 sm:w-8 h-6 xs:h-7 sm:h-8 rounded-full bg-gradient-to-r from-[#ED1D2B] to-[#c01522] flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <badge.icon className="w-3 xs:w-4 sm:w-4 h-3 xs:h-4 sm:h-4" />
                </motion.div>
                <span className="font-medium text-[8px] xs:text-[9px] sm:text-xs md:text-sm group-hover:text-[#ED1D2B] transition-colors duration-300">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Premium CTA Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#ED1D2B] to-[#c01522] hover:from-[#c01522] hover:to-[#a0101c] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white shadow-2xl transition-all duration-500 hover:shadow-[#ED1D2B]/50 transform hover:scale-105"
            >
              <span className="relative z-10">
                {/* Get Free Security Consultation */}
                Connect with a Security Professional
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#ED1D2B] to-[#c01522]"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
              <motion.div
                animate={{ scale: shouldReduceMotion ? 1 : [1, 1.3, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-[#ED1D2B]/30 rounded-full"
              />
            </Link>

            <Link
              href="tel:03300434152"
              className="relative inline-flex items-center justify-center rounded-full border-2 border-white/50 bg-white/10 backdrop-blur-sm px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/20 hover:shadow-xl hover:scale-105 group"
            >
              <span className="relative z-10">
                {/* View Our Services */}
                0330 043 4152
              </span>
              <div className="absolute inset-0 bg-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={item}
            className="flex flex-col items-center mt-8 sm:mt-10 cursor-pointer"
            onClick={() => {
              const nextSection = document.querySelector('.next-section');
              if (nextSection) {
                nextSection.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              } else {
                // Fallback: scroll by window height
                window.scrollTo({
                  top: window.innerHeight - 80,
                  behavior: 'smooth'
                });
              }
            }}
            aria-label="Scroll to next section"
          >
            <span className="text-gray-300 text-[8px] xs:text-[9px] sm:text-xs mb-2 hover:text-white transition-colors">
              Scroll to explore
            </span>
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-4 xs:w-5 h-6 xs:h-8 rounded-full border border-white/30 flex justify-center p-0.5"
            >
              <motion.div
                animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1 h-1 bg-white rounded-full"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative corner elements */}
      {/* <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-l from-[#ED1D2B] to-transparent opacity-50"></div> */}
    </section>
  );
}
