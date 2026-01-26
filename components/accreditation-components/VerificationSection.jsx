"use client";

import { FaSearch, FaShieldAlt, FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";

export default function VerificationSection() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 flex items-center justify-center">
              <FaSearch className="mr-3 text-[#ED1C2A]" /> Verifying Our Certifications
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              All our accreditations and certifications can be verified through official channels
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-left">
                <div className="flex items-center mb-4">
                  <FaShieldAlt className="text-[#ED1C2A] mr-3" />
                  <h3 className="text-lg font-bold text-gray-900">SIA Verification</h3>
                </div>
                <p className="text-gray-700 text-sm mb-4">
                  Verify our SIA Approved Contractor status through the official SIA database
                </p>
                <a
                  href="https://wisek9.co.uk/wp-content/uploads/2025/02/cop-certf.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center text-sm"
                >
                  Verify SIA Status
                  <FaExternalLinkAlt className="ml-2 text-xs" />
                </a>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200 text-left">
                <div className="flex items-center mb-4">
                  <FaCheckCircle className="text-[#ED1C2A] mr-3" />
                  <h3 className="text-lg font-bold text-gray-900">ISO Verification</h3>
                </div>
                <p className="text-gray-700 text-sm mb-4">
                  Confirm our ISO certifications through official certification bodies
                </p>
                <a
                  href="https://wisek9.co.uk/wp-content/uploads/2025/08/SC_Certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED1C2A] font-semibold hover:text-[#c01522] transition-colors duration-300 flex items-center text-sm"
                >
                  Verify ISO Certs
                  <FaExternalLinkAlt className="ml-2 text-xs" />
                </a>
              </div>
            </div>
            
            <div className="bg-[#ED1C2A]/10 rounded-xl p-6 border border-[#ED1C2A]/20">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Questions About Our Certifications?</h3>
              <p className="text-gray-700 mb-4">
                If you need further information about any of our accreditations or would like to verify our credentials, 
                please contact our team directly.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-[#ED1C2A] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#c01522] transition-colors duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}