"use client";

import { FaShieldAlt, FaCheck, FaBuilding, FaUserShield } from "react-icons/fa";

export default function SIACertificationSection() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <div className="bg-gradient-to-br from-[#ED1C2A] to-[#c01522] rounded-2xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mr-5">
                  <FaShieldAlt className="text-3xl" />
                </div>
                <h2 className="text-3xl font-bold">SIA Approved Contractor</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <FaCheck className="text-white mt-1 mr-3 flex-shrink-0" />
                  <p>Meets all requirements set by the Security Industry Authority (SIA)</p>
                </div>
                <div className="flex items-start">
                  <FaCheck className="text-white mt-1 mr-3 flex-shrink-0" />
                  <p>Demonstrates commitment to delivering exemplary security services</p>
                </div>
                <div className="flex items-start">
                  <FaCheck className="text-white mt-1 mr-3 flex-shrink-0" />
                  <p>Aligned with industry standards and best practices</p>
                </div>
                <div className="flex items-start">
                  <FaCheck className="text-white mt-1 mr-3 flex-shrink-0" />
                  <p>Ensures professional conduct and quality service delivery</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">About SIA Approval</h3>
            <p className="text-gray-700 mb-6">
              The Security Industry Authority (SIA) is responsible for regulating the private security industry in the UK. 
              As an SIA Approved Contractor, Wise-K9 meets rigorous standards for security services.
            </p>
            <p className="text-gray-700 mb-6">
              Our SIA approval demonstrates our commitment to excellence in the security sector. We ensure all our 
              security officers are properly licensed and trained according to SIA standards.
            </p>
            <p className="text-gray-700">
              This accreditation assures our clients that they are receiving security services from a company that 
              meets the highest industry standards for professionalism, training, and operational excellence.
            </p>
            
            <div className="mt-8 flex items-center">
              <div className="mr-6">
                <div className="w-16 h-16 rounded-full bg-[#ED1C2A]/10 flex items-center justify-center">
                  <FaUserShield className="text-[#ED1C2A] text-xl" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">SIA-Licensed Officers</h4>
                <p className="text-gray-700">All our security personnel are SIA-approved</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}