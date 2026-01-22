'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaChevronRight, FaShieldAlt, FaUsers, FaHome } from 'react-icons/fa';

export default function RegionCard({ region }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200 hover:border-[#ED1C2A]/50 transition-all duration-500"
    >
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${region.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute top-4 right-4">
            {region.icon}
          </div>
        </div>
        <div className="absolute bottom-4 left-4">
          <h3 className="text-xl font-bold text-white">{region.name}</h3>
          <p className="text-sm text-gray-200">{region.coverage}</p>
        </div>
      </div>

      <div className="p-6">
        <p className="text-gray-600 mb-4 text-sm">{region.description}</p>

        <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
          <div className="flex flex-col">
            <span className="text-gray-500">Sites</span>
            <span className="font-bold text-[#ED1C2A]">{region.stats.sites}+</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Officers</span>
            <span className="font-bold text-[#ED1C2A]">{region.stats.officers}+</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500">Coverage</span>
            <span className="font-bold text-[#ED1C2A]">{region.stats.coverage}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {region.specialties.slice(0, 2).map((specialty, idx) => (
            <span
              key={idx}
              className="text-xs bg-[#ED1C2A]/10 text-[#ED1C2A] px-2 py-1 rounded-full"
            >
              {specialty}
            </span>
          ))}
          {region.specialties.length > 2 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              +{region.specialties.length - 2} more
            </span>
          )}
        </div>
        
        <Link 
          href={`/regions/${region.id}`}
          className="w-full flex items-center justify-between bg-gradient-to-r from-[#ED1C2A] to-red-700 hover:from-red-700 hover:to-[#ED1C2A] text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(237,28,42,0.5)]"
        >
          <span>Explore Coverage</span>
          <FaChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}