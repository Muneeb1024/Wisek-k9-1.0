"use client";

import { FaDog, FaHardHat, FaUsers, FaBuilding, FaHandshake, FaCheck } from "react-icons/fa";

export default function IndustryMembershipsSection() {
  const memberships = [
    {
      id: 1,
      title: "NASDU Associate Member",
      description: "National Association of Security Dog Users - Shows commitment to highest standards in security dog services",
      icon: <FaDog className="text-2xl" />,
      image: "/accreditation/accreditation7.png"
    },
    {
      id: 2,
      title: "Construction Gold Member",
      description: "Pre-qualified to meet standards across the construction industry",
      icon: <FaHardHat className="text-2xl" />,
      image: "/accreditation/accreditation8.png"
    },
    {
      id: 3,
      title: "British Assessment Bureau Registration",
      description: "Meets requirements of COP 119 for labour provision in security sector",
      icon: <FaBuilding className="text-2xl" />,
      image: "/accreditation/accreditation4.png"
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Industry <span className="text-[#ED1C2A]">Memberships</span> & Associations
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Our participation in industry associations demonstrates our commitment to best practices
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {memberships.map((membership) => (
            <div 
              key={membership.id} 
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center text-white mr-4">
                  {membership.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{membership.title}</h3>
              </div>
              
              <p className="text-gray-700 mb-6">{membership.description}</p>
              
              <div className="flex items-center justify-center mb-6">
                <img 
                  src={membership.image} 
                  alt={`${membership.title} logo`} 
                  className="max-h-16 object-contain"
                />
              </div>
              
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <FaCheck className="text-[#ED1C2A] mt-1 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Industry-recognized standards</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-[#ED1C2A] mt-1 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Best practice guidelines</span>
                </li>
                <li className="flex items-start">
                  <FaCheck className="text-[#ED1C2A] mt-1 mr-2 flex-shrink-0" />
                  <span className="text-gray-700">Professional development</span>
                </li>
              </ul>
              
              {membership.id === 1 && (
                <a
                  href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-9001-ASCB.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                >
                  Learn More
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              )}
              {membership.id === 2 && (
                <a
                  href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-14001-ASCB.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                >
                  Learn More
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              )}
              {membership.id === 3 && (
                <a
                  href="#"
                  // target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
                >
                  Learn More
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}