'use client';

import { motion } from 'framer-motion';
import { FaShieldAlt, FaMapMarkerAlt, FaChevronRight, FaClock, FaUsers } from 'react-icons/fa';

export default function CityStats() {
  return (
    <div className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:border-[#ED1C2A]/50 transition-all duration-300"
          >
            <div className="text-4xl font-bold text-[#ED1C2A] mb-2">12</div>
            <div className="text-gray-700 flex items-center justify-center gap-2">
              <FaMapMarkerAlt className="text-sm" />
              Major Cities
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:border-[#ED1C2A]/50 transition-all duration-300"
          >
            <div className="text-4xl font-bold text-[#ED1C2A] mb-2">24/7</div>
            <div className="text-gray-700 flex items-center justify-center gap-2">
              <FaClock className="text-sm" />
              Protection
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:border-[#ED1C2A]/50 transition-all duration-300"
          >
            <div className="text-4xl font-bold text-[#ED1C2A] mb-2">3500+</div>
            <div className="text-gray-700 flex items-center justify-center gap-2">
              <FaShieldAlt className="text-sm" />
              Security Officers
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:border-[#ED1C2A]/50 transition-all duration-300"
          >
            <div className="text-4xl font-bold text-[#ED1C2A] mb-2">15+</div>
            <div className="text-gray-700 flex items-center justify-center gap-2">
              <FaUsers className="text-sm" />
              Years Experience
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}