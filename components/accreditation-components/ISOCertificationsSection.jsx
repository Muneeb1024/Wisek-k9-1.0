"use client";

import { FaCertificate, FaTree, FaCog, FaGlobe, FaCheck } from "react-icons/fa";

export default function ISOCertificationsSection() {
  return (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            <span className="text-[#ED1C2A]">ISO</span> Certifications
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            International standards demonstrating our commitment to quality and environmental responsibility
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ISO 9001:2015 Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center text-white mr-5">
                <FaCertificate className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">ISO 9001:2015</h3>
            </div>
            
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Quality Management System</h4>
            <p className="text-gray-700 mb-6">
              Our ISO 9001:2015 certification demonstrates our commitment to quality management systems. 
              This internationally recognized standard ensures consistent quality in our services and continuous improvement.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Systematic approach to quality management</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Continuous improvement processes</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Customer-focused service delivery</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Enhanced operational efficiency</p>
              </div>
            </div>
            
            <a
              href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-9001-ASCB.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
            >
              View Certificate Details
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </a>
          </div>

          {/* ISO 14001:2015 Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ED1C2A] to-[#c01522] flex items-center justify-center text-white mr-5">
                <FaTree className="text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">ISO 14001:2015</h3>
            </div>
            
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Environmental Management System</h4>
            <p className="text-gray-700 mb-6">
              Our ISO 14001:2015 certification reflects our commitment to environmental responsibility. 
              This standard ensures we minimize our environmental impact while maintaining operational excellence.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Commitment to environmental responsibility</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Sustainable operational practices</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Continuous environmental improvement</p>
              </div>
              <div className="flex items-start">
                <FaCheck className="text-[#ED1C2A] mt-1 mr-3 flex-shrink-0" />
                <p>Reduced environmental impact</p>
              </div>
            </div>
            
            <a
              href="https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-14001-ASCB.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center"
            >
              View Certificate Details
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}