"use client";

import { FaUserShield, FaUsers, FaHeart, FaGraduationCap, FaBuilding, FaHandsHelping } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CareerBenefitsSection() {
  const benefits = [
    {
      icon: <FaUserShield className="text-3xl" />,
      title: "Stable Employment",
      description: "Enjoy long-term career opportunities in the growing security industry"
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Inclusive Culture",
      description: "Join a diverse workplace that values everyone's contribution"
    },
    {
      icon: <FaHeart className="text-3xl" />,
      title: "Collaborative Environment",
      description: "Work in teams that support each other and share success"
    },
    {
      icon: <FaGraduationCap className="text-3xl" />,
      title: "Learning Opportunities",
      description: "Access training and development to advance your career"
    },
    {
      icon: <FaBuilding className="text-3xl" />,
      title: "Team Building",
      description: "Participate in activities that strengthen our workplace bonds"
    },
    {
      icon: <FaHandsHelping className="text-3xl" />,
      title: "Growth Potential",
      description: "Take advantage of advancement opportunities as we expand"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Why Join <span className="text-[#ED1C2A]">Wise-K9?</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We offer more than just a job - we provide a career path with numerous benefits
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl border border-gray-100 text-center hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#ED1C2A]/10 to-[#c01522]/10 flex items-center justify-center mx-auto mb-6 text-[#ED1C2A] group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{benefit.title}</h3>
              <p className="text-gray-700">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}