"use client";

import { FaUserShield, FaUniversalAccess, FaLock, FaShieldAlt, FaCheck } from "react-icons/fa";

export default function ComplianceSafetyCertificationsSection() {
  const certifications = [
    {
      id: 1,
      title: "SafeContractor Approved",
      description: "Reflects commitment to excellence in health and safety management",
      icon: <FaShieldAlt className="text-2xl" />,
      image: "/accreditation/accreditation5.png"
    },
    {
      id: 2,
      title: "Disability Confident Employer",
      description: "Committed to creating a supportive and inclusive workplace",
      icon: <FaUniversalAccess className="text-2xl" />,
      image: "/accreditation/accreditation6.png"
    },
    {
      id: 3,
      title: "ICO Accredited Member",
      description: "Demonstrates commitment to data protection and privacy",
      icon: <FaLock className="text-2xl" />,
      image: "/accreditation/accreditation9.png"
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Compliance & <span className="text-[#ED1C2A]">Safety</span> Certifications
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Our commitment to safety, compliance, and ethical business practices
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div 
              key={cert.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center text-white mr-4">
                    {cert.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{cert.title}</h3>
                </div>
                
                <p className="text-gray-700 mb-6">{cert.description}</p>
                
                <div className="flex items-center justify-center mb-6">
                  <img 
                    src={cert.image} 
                    alt={`${cert.title} logo`} 
                    className="max-h-16 object-contain"
                  />
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start">
                    <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Industry-recognized standards</p>
                  </div>
                  <div className="flex items-start">
                    <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Compliance with regulations</p>
                  </div>
                  <div className="flex items-start">
                    <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                    <p className="text-gray-700">Best practice implementation</p>
                  </div>
                </div>
                
                {cert.id === 1 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                  >
                    View Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {cert.id === 2 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                  >
                    View Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {cert.id === 3 && (
                  <a
                    href="https://wisek9.co.uk/wp-content/uploads/2025/08/SC_Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                  >
                    View Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}