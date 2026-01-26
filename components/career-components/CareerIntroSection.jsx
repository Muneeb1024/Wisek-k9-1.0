"use client";

import { FaShieldAlt, FaUsers, FaHandshake } from "react-icons/fa";

export default function CareerIntroSection() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Shape Your Future with <span className="text-[#ED1C2A]">Wise-K9</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            At Wise-K9, we're not just a security company – we're a community of professionals dedicated to 
            protecting businesses and properties across the UK. We believe in developing careers, fostering 
            an inclusive culture, and creating collaborative work environments.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#ED1C2A]/10 flex items-center justify-center mb-4">
                <FaShieldAlt className="text-[#ED1C2A] text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Industry Expertise</h3>
              <p className="text-gray-600 text-center">
                Grow your skills in the security industry with our experienced team
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#ED1C2A]/10 flex items-center justify-center mb-4">
                <FaUsers className="text-[#ED1C2A] text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Inclusive Culture</h3>
              <p className="text-gray-600 text-center">
                Join a diverse team that values collaboration and mutual respect
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#ED1C2A]/10 flex items-center justify-center mb-4">
                <FaHandshake className="text-[#ED1C2A] text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Career Growth</h3>
              <p className="text-gray-600 text-center">
                Take advantage of stable employment and advancement opportunities
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}