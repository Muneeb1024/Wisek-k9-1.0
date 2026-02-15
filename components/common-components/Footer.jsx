"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll to top button visibility
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setShowScrollTop(window.scrollY > 300);
    });
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative bg-black text-white overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-12">
          {/* Header Section - Logo and Social */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 pb-10 border-b border-gray-800/50">
            {/* Logo */}
            <Link href={"/"}>
              <Image
                src="/logos/wisek9-logo1.gif"
                width={160}
                height={50}
                alt="Wise-K9 Logo"
              />
            </Link>

            {/* Social Media Icons */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/Wisek9Ltd"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 group shadow-md"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-red-600 group-hover:text-white text-base transition-colors duration-300" />
              </a>
              <a
                href="https://www.instagram.com/wisek9ltd/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 group shadow-md"
                aria-label="Instagram"
              >
                <FaInstagram className="text-red-600 group-hover:text-white text-base transition-colors duration-300" />
              </a>
              <a
                href="https://www.linkedin.com/company/wisek9-security/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-white hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 group shadow-md"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-red-600 group-hover:text-white text-base transition-colors duration-300" />
              </a>
            </div>
          </div>

          {/* Main Footer Content - 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
            {/* Column 1 - Contact Information */}
            <div className="lg:col-span-3 space-y-5">
              {/* Head Office Address */}
              <div className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-white text-lg mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <Link
                    href={
                      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2493.7162146736955!2d-0.7500331874937569!3d51.31634517165279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875d533afe0a42b%3A0xc62652e32d3c74e7!2sRegus%20-%20Camberley%20Frimley%20Rd!5e0!3m2!1sen!2s!4v1770245709456!5m2!1sen!2s"
                    }
                    target="_blank"
                  >
                    
                    <span className="block">
                     Regus, Frimley Rd, Frimley, Camberley GU16 7ER
                    </span>
                  </Link>
                </div>
              </div>

               {/* <div className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-white text-lg mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <Link
                    href={
                      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2493.7162146736955!2d-0.7500331874937569!3d51.31634517165279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875d533afe0a42b%3A0xc62652e32d3c74e7!2sRegus%20-%20Camberley%20Frimley%20Rd!5e0!3m2!1sen!2s!4v1770245709456!5m2!1sen!2s"
                    }
                    target="_blank"
                  >
                    
                    <span className="block">
                    Regional Office -&gt; Regus - Plymouth Sutton Harbour  4th Floor, Sutton Harbour, 6 North East Quay Salt Quay House, Plymouth PL4 0HP
                    </span>
                  </Link>
                </div>
              </div> */}

               <div className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-white text-lg mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <Link
                    href={
                      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2493.7162146736955!2d-0.7500331874937569!3d51.31634517165279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875d533afe0a42b%3A0xc62652e32d3c74e7!2sRegus%20-%20Camberley%20Frimley%20Rd!5e0!3m2!1sen!2s!4v1770245709456!5m2!1sen!2s"
                    }
                    target="_blank"
                  >
                    
                    <span className="block">
                    Regional Office -&gt; 1 Macdowall Street, Paisley PA3 2NB, Scotland
                    </span>
                  </Link>
                </div>
              </div>

               {/* <div className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-white text-lg mt-1 flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <Link
                    href={
                      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2493.7162146736955!2d-0.7500331874937569!3d51.31634517165279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875d533afe0a42b%3A0xc62652e32d3c74e7!2sRegus%20-%20Camberley%20Frimley%20Rd!5e0!3m2!1sen!2s!4v1770245709456!5m2!1sen!2s"
                    }
                    target="_blank"
                  >
                    
                    <span className="block">
                    Regional Office -&gt; Blake House, 18 Blake Street, York, YO1 8QG
                    </span>
                  </Link>
                </div>
              </div> */}

              

              {/* Phone */}
              <a
                href="tel:03300434152"
                className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-300"
              >
                <FaPhoneAlt className="text-white text-lg flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  0330 043 4152
                </span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/447415274698"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-300"
              >
                <FaWhatsapp className="text-white text-lg flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  +44 7415 274698
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@wisek9.co.uk"
                className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-300"
              >
                <FaEnvelope className="text-white text-lg flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  info@wisek9.co.uk
                </span>
              </a>

              {/* Services Link */}
              {/* <Link
                href="/services"
                className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-300 pt-2"
              >
                <FaArrowRight className="text-white text-lg flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  services
                </span>
              </Link> */}
            </div>

            {/* Column 2 - Useful Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xl font-semibold text-white mb-3">
                Useful links
              </h3>
              <div className="flex gap-2 mb-6">
                <div className="w-12 h-0.5 bg-red-600"></div>
                <div className="w-12 h-0.5 bg-white"></div>
              </div>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-red-600 hover:text-red-500 transition-colors duration-300 text-base inline-block hover:translate-x-1 transform"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about-us"
                    className="text-gray-300 hover:text-red-600 transition-colors duration-300 text-base inline-block hover:translate-x-1 transform"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-gray-300 hover:text-red-600 transition-colors duration-300 text-base inline-block hover:translate-x-1 transform"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/career"
                    className="text-gray-300 hover:text-red-600 transition-colors duration-300 text-base inline-block hover:translate-x-1 transform"
                  >
                    Career
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-300 hover:text-red-600 transition-colors duration-300 text-base inline-block hover:translate-x-1 transform"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 - What We Do */}
            <div className="lg:col-span-3">
              <h3 className="text-xl font-semibold text-white mb-3">
                What We Do
              </h3>

              <div className="flex gap-2 mb-6">
                <div className="w-12 h-0.5 bg-red-600"></div>
                <div className="w-12 h-0.5 bg-white"></div>
              </div>

              <ul className="space-y-3">
                {/* <Link
                  href="/services"
                  className="flex items-center gap-3 group hover:translate-x-1 transition-transform duration-300 pt-2"
                >
                  <FaArrowRight className="text-white text-lg flex-shrink-0 group-hover:text-red-600 transition-colors duration-300" />
                  <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                    services
                  </span>
                </Link> */}

                <li className="text-gray-300 text-base"><Link href={"/services"}>Services</Link></li>
                <li className="text-gray-300 text-base"><Link href={"/services/manned-guards"}>Manned guarding</Link></li>
                <li className="text-gray-300 text-base"><Link href={"/services/construction-security"}>Construction Security</Link></li>
                <li className="text-gray-300 text-base"><Link href={"/services/temporary-staff"}>Temporary staff support services</Link></li>
                

                <Link href={"/construction-security"}>
                </Link>

                <Link href={"/temporary-staff"}>
                </Link>
              </ul>
            </div>

            {/* Column 4 - Threat Levels */}
            <div className="lg:col-span-3">
              <h3 className="text-xl font-semibold text-white mb-3">
                Threat Levels
              </h3>
              <div className="flex gap-2 mb-6">
                <div className="w-12 h-0.5 bg-red-600"></div>
                <div className="w-12 h-0.5 bg-white"></div>
              </div>

              <div className="mb-6">
                <p className="text-lg font-semibold text-white mb-3">
                  MI5- The Security Service
                </p>
                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  Citizens should stay alert as the current national threat
                  level is substantial
                </p>
              </div>

              <a
                href="https://www.mi5.gov.uk/threat-levels"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-red-600 font-bold text-base py-3 px-6 rounded transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 transform"
              >
                Substantial
                <FaArrowRight className="text-sm" />
              </a>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 border-t border-gray-800/50">
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              © {new Date().getFullYear()} Your Safety with Wise-K9 -Wise
              Security Guard Service. Company registered in England and Wales
              with a company number 13043701. VAT Reg No. 430 2828 22
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button - Fixed Position */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-12 h-12 bg-white hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group z-50 hover:scale-110 transform"
          aria-label="Scroll to top"
        >
          <FaArrowUp className="text-red-600 group-hover:text-white text-base transition-colors duration-300" />
        </button>
      )}
    </>
  );
}
