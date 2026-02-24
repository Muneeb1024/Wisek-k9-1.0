'use client';
import Link from 'next/link';
import { FaShieldAlt, FaCheckCircle, FaGlobeEurope } from 'react-icons/fa';


export default function AboutHero() {
  return (
    <section
      className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden"
      aria-label="About Hero Section"
    >
      {/* Background Video with Overlay */}
      {/* <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.5) contrast(1.1)" }}
          aria-hidden="true"
        >
          <source src="/common/homebannervideo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/60 via-black/60 to-[#ED1D2B]/60"></div>
      </div> */}

{/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
         <div
           className="w-full h-full bg-cover bg-center"
           style={{ backgroundImage: "url('/common/concierge-security.jpg')" }}
         />
         <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/80 via-black/70 to-[#ED1D2B]/80"></div>       </div>
      

      {/* Static Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ED1D2B]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

      {/* Breadcrumb */}
      {/* <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20">
        <nav className="flex items-center space-x-2 text-white text-sm" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#ED1D2B] transition-colors">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-[#ED1D2B] font-semibold">About</span>
        </nav>
      </div> */}

      {/* Main Content */}
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        <div className="space-y-6 text-center">
          {/* Trust Indicators */}
          <div className="flex justify-center gap-3 sm:gap-6 mb-4">
            <div className="flex items-center text-white/90 text-[10px] sm:text-sm">
              <FaShieldAlt className="text-[#ED1D2B] mr-1 sm:mr-2" /> SIA Licensed
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-sm">
              <FaGlobeEurope className="text-[#ED1D2B] mr-1 sm:mr-2" /> 87% UK Coverage
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-sm">
              <FaCheckCircle className="text-[#ED1D2B] mr-1 sm:mr-2" /> 24/7 Service
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">

            About <span className="text-[#ED1D2B]">Wise-K9</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed">
            SIA-Licensed Security Experts
          </p>


          {/* Description */}
          <div className="max-w-4xl mx-auto">
            <p className="text-white/90 text-xs sm:text-sm md:text-base lg:text-lg">
              {/* Wise-K9 is a trusted UK security provider offering bespoke guarding, canine security, and event protection services.
              Our mission is to deliver safety with professionalism, transparency, and confidence. */}

              Wise-K9 is a UK private security provider delivering licensed and professional security services across public and private sector environments. We support clients with structured, compliant, and site-focused security solutions designed to meet operational and regulatory requirements.Wise-K9 is approved by the SIA to provide security guarding services and delivers 24/7, reliable security coverage across the UK
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link
              href="/contact-us"
              className="px-8 py-3 bg-[#ED1D2B] hover:bg-[#c01522] text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
            </Link>
            <Link
              href="tel:0330 043 4152"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 transition-all duration-300 transform hover:scale-105"
            >
              0330 043 4152
            </Link>
          </div>
        </div>
      </div>

      {/* Static Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="text-white/70 text-xs mb-2">Explore More</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center p-1">
          <div className="w-1 h-1 bg-white rounded-full"></div>
        </div>
      </div> */}
    </section>
  );
}



// import Link from 'next/link';
// import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

// export default function ContactHero() {
//   return (
//     <section 
//       className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden"
//       aria-label="Contact Hero Section"
//     >
//       {/* Background Image with Overlay */}
//       <div className="absolute inset-0 z-0">
//         <div
//           className="w-full h-full bg-cover bg-center"
//           style={{ backgroundImage: "url('/common/coverage.jpg')" }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/80 via-black/70 to-[#ED1D2B]/80"></div>
//       </div>

//       {/* Animated Background Elements */}
//       <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ED1D2B]/5 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

//       {/* Breadcrumb */}
//       {/* <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20">
//         <nav className="flex items-center space-x-2 text-white text-sm" aria-label="Breadcrumb">
//           <Link href="/" className="hover:text-[#ED1D2B] transition-colors">
//             Home
//           </Link>
//           <span className="text-gray-300">/</span>
//           <span className="text-[#ED1D2B] font-semibold">Contact</span>
//         </nav>
//       </div> */}

//       {/* Main Content */}
//       <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
//         <div className="space-y-6 text-center">
//           {/* Contact Information */}
//           <div className="flex flex-wrap justify-center gap-8 mb-6">
//             <div className="flex items-center text-white/90 text-sm">
//               <FaPhone className="text-[#ED1D2B] mr-2" /> 0330 043 4152
//             </div>
//             <div className="flex items-center text-white/90 text-sm">
//               <FaEnvelope className="text-[#ED1D2B] mr-2" /> info@wisek9.co.uk
//             </div>
//             <div className="flex items-center text-white/90 text-sm">
//               <FaMapMarkerAlt className="text-[#ED1D2B] mr-2" /> UK Wide Coverage
//             </div>
//           </div>

//           {/* Main Heading */}
//           <h1 
//             className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
//           >
//             About <span className="text-[#ED1D2B]">Wise-K9</span>
//           </h1>

//           {/* Subheading */}
//           <p 
//             className="text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed"
//           >
//             Get in Touch with Our Security Experts
//           </p>

//           {/* Description */}
//           <div className="max-w-4xl mx-auto">
//             <p className="text-white/90 text-base md:text-lg">
//               Have questions about our security services? Reach out to our team for a free consultation. 
//               We're available 24/7 to discuss your security needs.
//             </p>
//           </div>

//           {/* CTA Buttons */}
//           <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
//             <Link
//               href="tel:03300434152"
//               className="px-8 py-3 bg-[#ED1D2B] hover:bg-[#c01522] text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
//             >
//               <FaPhone /> Call Us Now
//             </Link>
//             <Link
//               href="/contact"
//               className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
//             >
//               <FaEnvelope /> Send Message
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
//         <span className="text-white/70 text-xs mb-2">Learn More</span>
//         <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center p-1">
//           <div className="w-1 h-1 bg-white rounded-full"></div>
//         </div>
//       </div> */}
//     </section>
//   );
// }