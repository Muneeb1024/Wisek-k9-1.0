'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaChevronRight, FaShieldAlt, FaUsers, FaBuilding } from 'react-icons/fa';

export default function CityCard({ city }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl hover:border-[#ED1C2A]/30 transition-all duration-300"
    >
      <div className="relative h-40 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url(${city.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40"></div>
        </div>
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full">
          {city.icon}
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-800">{city.name}</h3>
          <span className="text-xs bg-[#ED1C2A]/10 text-[#ED1C2A] px-2 py-1 rounded-full">
            {city.stats.officers} officers
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{city.description}</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {city.specialties.slice(0, 3).map((specialty, idx) => (
            <span
              key={idx}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {specialty}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span>{city.stats.sites}+ sites</span>
          <span className="flex items-center text-[#ED1C2A]">
            {city.stats.coverage} <FaChevronRight className="ml-1 text-xs" />
          </span>
        </div>

        <Link
          href={`/cities/${city.id}`}
          className="w-full inline-flex items-center justify-center bg-white border-2 border-[#ED1C2A] text-[#ED1C2A] hover:bg-[#ED1C2A] hover:text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}