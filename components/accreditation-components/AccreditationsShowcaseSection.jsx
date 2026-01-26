"use client";

import { FaShieldAlt, FaCertificate, FaGlobe, FaCheckCircle, FaStar, FaUsers, FaBuilding, FaLock } from "react-icons/fa";

export default function AccreditationsShowcaseSection() {
  const accreditations = [
    {
      id: 1,
      title: "SIA Approved Contractor",
      description: "Meets all requirements set by the Security Industry Authority (SIA)",
      icon: <FaShieldAlt className="text-3xl" />,
      image: "/accreditation/accreditation1.png"
    },
    {
      id: 2,
      title: "ISO 9001:2015 Certified",
      description: "Demonstrates commitment to quality management systems",
      icon: <FaCertificate className="text-3xl" />,
      image: "/accreditation/accreditation2.png"
    },
    {
      id: 3,
      title: "ISO 14001:2015 Certified",
      description: "Reflects commitment to environmental responsibility",
      icon: <FaGlobe className="text-3xl" />,
      image: "/accreditation/accreditation3.png"
    },
    {
      id: 4,
      title: "COP 119:2025 Accredited",
      description: "Meets standards for labour provision in security sector",
      icon: <FaCheckCircle className="text-3xl" />,
      image: "/accreditation/accreditation4.png"
    },
    {
      id: 5,
      title: "SafeContractor Approved",
      description: "Demonstrates excellence in health and safety management",
      icon: <FaStar className="text-3xl" />,
      image: "/accreditation/accreditation5.png"
    },
    {
      id: 6,
      title: "Disability Confident Employer",
      description: "Committed to creating inclusive workplace opportunities",
      icon: <FaUsers className="text-3xl" />,
      image: "/accreditation/accreditation6.png"
    },
    {
      id: 7,
      title: "NASDU Associate Member",
      description: "Shows commitment to highest standards in security dog services",
      icon: <FaLock className="text-3xl" />,
      image: "/accreditation/accreditation7.png"
    },
    {
      id: 8,
      title: "Construction Gold Member",
      description: "Pre-qualified to meet construction industry standards",
      icon: <FaBuilding className="text-3xl" />,
      image: "/accreditation/accreditation8.png"
    },
    {
      id: 9,
      title: "ICO Accredited Member",
      description: "Demonstrates commitment to data protection and privacy",
      icon: <FaStar className="text-3xl" />,
      image: "/accreditation/accreditation9.png"
    }
  ];

  return (
    <div id="certifications" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Our <span className="text-[#ED1C2A]">Certifications</span> & Accreditations
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We maintain the highest industry standards through recognized certifications and accreditations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accreditations.map((accreditation) => (
            <div
              key={accreditation.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
            >
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center text-white mr-4">
                    {accreditation.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{accreditation.title}</h3>
                </div>

                <p className="text-gray-700 mb-6 flex-grow">{accreditation.description}</p>

                <div className="flex items-center justify-center mb-6">
                  <img
                    src={accreditation.image}
                    alt={`${accreditation.title} logo`}
                    className="max-h-24 object-contain"
                  />
                </div>

                {accreditation.id === 1 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 2 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 3 && (
                  <a
                    href="https://wisek9.co.uk/wp-content/uploads/2025/02/cop-certf.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 4 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 5 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 6 && (
                  <a
                    href="#"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 7 && (
                  <a
                    href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-9001-ASCB.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 8 && (
                  <a
                    href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-14001-ASCB.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </a>
                )}
                {accreditation.id === 9 && (
                  <a
                    href="https://wisek9.co.uk/wp-content/uploads/2025/08/SC_Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center justify-center mt-auto"
                  >
                    See Details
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