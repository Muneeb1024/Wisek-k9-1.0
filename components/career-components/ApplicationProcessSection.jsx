"use client";

import { FaSearch, FaFolderOpen, FaPaperPlane, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ApplicationProcessSection() {
  const steps = [
    {
      icon: <FaSearch className="text-2xl" />,
      title: "Browse Openings",
      description: "Explore our current job listings to find the right opportunity for you"
    },
    {
      icon: <FaFolderOpen className="text-2xl" />,
      title: "Select Position",
      description: "Choose the role that best matches your skills and career goals"
    },
    {
      icon: <FaPaperPlane className="text-2xl" />,
      title: "Submit Application",
      description: "Complete the application form and submit your details"
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Wait for Response",
      description: "Our HR team will review your application and contact suitable candidates"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            How to <span className="text-[#ED1C2A]">Apply</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Follow these simple steps to apply for a position at Wise-K9
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-[#ED1C2A] to-[#c01522] transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative flex flex-col md:flex-row items-center"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  {/* For mobile - show all on left */}
                  <div className="md:hidden flex items-center mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] text-white">
                      {step.icon}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                    </div>
                  </div>

                  {/* For desktop - alternate sides */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] text-white z-10">
                    {step.icon}
                  </div>

                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-16 md:text-right md:order-first' : 'md:pl-16 md:text-left md:order-last'}`}>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
                      <p className="text-gray-700">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="mt-16 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-200 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-900 flex items-center">
              <span className="w-3 h-3 bg-[#ED1C2A] rounded-full mr-3"></span>
              Application Tips
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-[#ED1C2A] mr-3">•</span>
                <span className="text-gray-700">We encourage applications from people with diverse backgrounds who are dedicated to learning</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#ED1C2A] mr-3">•</span>
                <span className="text-gray-700">Make sure to tailor your application to the specific role</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#ED1C2A] mr-3">•</span>
                <span className="text-gray-700">Highlight your relevant experience and skills in the security field</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#ED1C2A] mr-3">•</span>
                <span className="text-gray-700">Include any certifications or training that relate to the position</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}