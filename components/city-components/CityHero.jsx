"use client";

import { motion } from "framer-motion";
import { FaShieldAlt, FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

export default function CityHero() {
  return (
    <div className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/cities/city10.jpg)" }}
        ></div>
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
            <span className="text-[#ED1C2A]">Cities</span> We Serve
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8">
            Comprehensive security coverage across 12 major UK cities with
            specialized local teams
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
              <FaShieldAlt className="text-[#ED1C2A]" />
              <span>12 Cities</span>
            </div>
            <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
              <FaMapMarkerAlt className="text-[#ED1C2A]" />
              <span>Nationwide Coverage</span>
            </div>
            <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
              <FaChevronRight className="text-[#ED1C2A]" />
              <span>24/7 Protection</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
