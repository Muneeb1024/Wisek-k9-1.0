"use client";

import { FaBuilding, FaMapMarkerAlt, FaGlobeEurope, FaLandmark, FaCity } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CompanyOfficesSection() {
  const offices = [
    {
      id: 1,
      name: "Head Office",
      address: "Regus – Camberley Frimley Rd, Frimley Road, Frimley, Camberley, GU16 7ER",
      type: "Head Office",
      icon: <FaGlobeEurope className="text-2xl" />,
      city: "Camberley"
    },
    {
      id: 2,
      name: "Regional Office - Plymouth",
      address: "Regus - Plymouth Sutton Harbour 4th Floor, Sutton Harbour, 6 North East Quay Salt Quay House, Plymouth PL4 0HP",
      type: "Regional Office",
      icon: <FaCity className="text-2xl" />,
      city: "Plymouth"
    },
    {
      id: 3,
      name: "Regional Office - Scotland",
      address: "1 Macdowall Street, Paisley PA3 2NB, Scotland",
      type: "Regional Office",
      icon: <FaLandmark className="text-2xl" />,
      city: "Paisley"
    },
    {
      id: 4,
      name: "Regional Office - York",
      address: "Blake House, 18 Blake Street, York, YO1 8QG",
      type: "Regional Office",
      icon: <FaBuilding className="text-2xl" />,
      city: "York"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Our <span className="text-[#ED1C2A]">Locations</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Find us at one of our offices across the UK
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {offices.map((office, index) => (
            <motion.div
              key={office.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="p-8">
                <div className="flex items-start mb-6">
                  <div className="mr-5 mt-1 text-[#ED1C2A]">
                    {office.icon}
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h3 className="text-2xl font-bold text-gray-900">{office.name}</h3>
                      <span className="ml-4 bg-gradient-to-r from-[#ED1C2A] to-[#c01522] text-white text-xs px-3 py-1 rounded-full">
                        {office.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-1">{office.city}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="mr-5 mt-1 text-[#ED1C2A]">
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <p className="text-gray-700 text-lg">{office.address}</p>
                </div>

                <div className="mt-6">
                  <button className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center">
                    Get Directions
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}