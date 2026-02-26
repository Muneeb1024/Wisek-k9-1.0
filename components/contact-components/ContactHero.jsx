import Link from 'next/link';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactHero() {

  return (
    <section 
      className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden"
      aria-label="Contact Hero Section"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/common/coverage.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/80 via-black/70 to-[#ED1D2B]/80"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ED1D2B]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

      {/* Breadcrumb */}
      {/* <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20">
        <nav className="flex items-center space-x-2 text-white text-sm" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#ED1D2B] transition-colors">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-[#ED1D2B] font-semibold">Contact</span>
        </nav>
      </div> */}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        <div className="space-y-6 text-center">
          {/* Contact Information */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6">
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaPhoneAlt className="text-[#ED1D2B] mr-1 text-[10px] sm:text-xs" /> 0330 043 4152
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaEnvelope className="text-[#ED1D2B] mr-1 text-[10px] sm:text-xs" /> info@wisek9.co.uk
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaMapMarkerAlt className="text-[#ED1D2B] mr-1 text-[10px] sm:text-xs" /> UK Wide Coverage
            </div>
          </div>

          {/* Main Heading */}
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            Get in Touch <span className="text-[#ED1D2B]">with Wise-K9</span>
          </h1>

          {/* Subheading */}
          <p
            className="text-sm md:text-lg text-white max-w-3xl mx-auto leading-tight"
          >
            Speak to Wise-K9 for Security Services You Can Trust
          </p>

          {/* Description */}
          <div className="max-w-4xl mx-auto px-2">
            <p className="text-white/90 text-xs sm:text-sm md:text-base lg:text-lg">
              Have questions about our security services? Contact our team for a free consultation. We're available 24/7 to discuss your security requirements.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link
              href="tel:03300434152"
              className="px-8 py-3 bg-[#ED1D2B] hover:bg-[#c01522] text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <FaPhoneAlt /> Call Us Now
            </Link>
            <Link
              href="/contact-us"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <FaEnvelope /> Send Message
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="text-white/70 text-xs mb-2">Learn More</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center p-1">
          <div className="w-1 h-1 bg-white rounded-full"></div>
        </div>
      </div> */}
    </section>
  );
}