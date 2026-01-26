"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaCalendarAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function JobListingsSection() {
  // Job data based on the fetched information
  const [jobs] = useState([
    {
      id: 1,
      title: "Marketing Manager",
      location: "Camberley, Surrey",
      type: "Permanent, Full-time",
      deadline: "Monday, 20th October 2025, by 5:00 PM",
      deadlineDate: "2025-10-20",
      description: "Responsible for developing and implementing marketing strategies to promote Wise-K9 services. This role involves managing campaigns, analyzing market trends, and collaborating with the sales team to drive business growth.",
      responsibilities: [
        "Develop and execute marketing strategies",
        "Manage digital marketing campaigns",
        "Analyze market trends and competitor activity",
        "Collaborate with sales team"
      ],
      requirements: [
        "Bachelor's degree in Marketing or related field",
        "3+ years of marketing experience",
        "Strong analytical skills",
        "Experience with digital marketing tools"
      ]
    },
    {
      id: 2,
      title: "Operations Manager",
      location: "Camberley, Surrey",
      type: "Permanent, Full-time",
      deadline: "Saturday, 20th September 2025, by 5:00 PM",
      deadlineDate: "2025-09-20",
      description: "Oversee daily operations and ensure efficient delivery of security services. This role involves managing teams, coordinating with clients, and maintaining operational standards.",
      responsibilities: [
        "Oversee daily operations",
        "Coordinate with clients and teams",
        "Maintain operational standards",
        "Manage operational budgets"
      ],
      requirements: [
        "Bachelor's degree in Business Administration or related field",
        "5+ years of operations management experience",
        "Leadership skills",
        "Knowledge of security industry"
      ]
    },
    {
      id: 3,
      title: "CCTV Engineer",
      location: "Camberley, Surrey",
      type: "Permanent, Full-time",
      deadline: "Saturday, 20th September 2025, by 5:00 PM",
      deadlineDate: "2025-09-20",
      description: "Install, maintain, and repair CCTV systems for our security solutions. This role involves technical installation, troubleshooting, and providing technical support.",
      responsibilities: [
        "Install CCTV systems",
        "Perform maintenance and repairs",
        "Provide technical support",
        "Document system configurations"
      ],
      requirements: [
        "Technical qualification in Electronics or related field",
        "Experience with CCTV systems",
        "Problem-solving skills",
        "Ability to work independently"
      ]
    }
  ]);

  const [expandedJob, setExpandedJob] = useState(null);

  const toggleExpand = (id) => {
    setExpandedJob(expandedJob === id ? null : id);
  };

  return (
    <div id="jobs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Current <span className="text-[#ED1C2A]">Opportunities</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Explore our current job openings and take the next step in your career with Wise-K9
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div
                  className="p-8 cursor-pointer"
                  onClick={() => toggleExpand(job.id)}
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div className="flex-1 mb-4 md:mb-0 md:mr-6">
                      <div className="flex items-center mb-3">
                        <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                        <span className="ml-4 bg-[#ED1C2A]/10 text-[#ED1C2A] text-sm px-3 py-1 rounded-full">
                          {job.type}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-6 text-gray-600">
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="mr-2 text-[#ED1C2A]" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center">
                          <FaCalendarAlt className="mr-2 text-[#ED1C2A]" />
                          <span>Deadline: {job.deadline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <button className="px-8 py-3 bg-gradient-to-r from-[#ED1C2A] to-[#c01522] text-white rounded-full hover:from-[#c01522] hover:to-[#a0101c] transition-all duration-300 font-semibold shadow-lg hover:shadow-[#ED1C2A]/30">
                        Apply Now
                      </button>
                      <button className="ml-4 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#ED1C2A] hover:text-white transition-colors duration-300">
                        {expandedJob === job.id ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                    </div>
                  </div>

                  {expandedJob === job.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-8 pt-8 border-t border-gray-100 overflow-hidden"
                    >
                      <p className="text-gray-700 mb-6 text-lg">{job.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-2 h-2 bg-[#ED1C2A] rounded-full mr-2"></span>
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {job.responsibilities.map((resp, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-[#ED1C2A] mr-2">•</span>
                                <span className="text-gray-700">{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-2 h-2 bg-[#ED1C2A] rounded-full mr-2"></span>
                            Requirements
                          </h4>
                          <ul className="space-y-2">
                            {job.requirements.map((req, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-[#ED1C2A] mr-2">•</span>
                                <span className="text-gray-700">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8">
                        <button className="px-8 py-3 bg-gradient-to-r from-[#ED1C2A] to-[#c01522] text-white rounded-full hover:from-[#c01522] hover:to-[#a0101c] transition-all duration-300 font-semibold shadow-lg hover:shadow-[#ED1C2A]/30">
                          Apply for this Position
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}