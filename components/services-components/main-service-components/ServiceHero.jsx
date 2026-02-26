import Link from "next/link";
import {
  FaShieldAlt,
  FaMapMarkerAlt,
  FaClock,
  FaConciergeBell,
} from "react-icons/fa";

export default function ServiceHero() {
  return (
    <section
      className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden"
      aria-label="Services Hero Section"
    >
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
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
        </video>

        <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/70 via-black/70 to-[#ED1D2B]/70"></div>
      </div>

      {/* Decorative Blur Elements (Hidden on Small Screens for Performance) */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ED1D2B]/5 rounded-full blur-2xl hidden md:block"></div>
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-white/5 rounded-full blur-2xl hidden md:block"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        <div className="space-y-6 text-center">

          {/* Trust Indicators (Matched to Contact Scaling Pattern) */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6">
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaShieldAlt className="text-[#ED1D2B] mr-1" /> SIA Licensed
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaMapMarkerAlt className="text-[#ED1D2B] mr-1" /> 87% UK Coverage
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaClock className="text-[#ED1D2B] mr-1" /> 24/7 Service
            </div>
            <div className="flex items-center text-white/90 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              <FaConciergeBell className="text-[#ED1D2B] mr-1" /> Professional Staff
            </div>
          </div>

          {/* Main Heading (Matched Scaling Logic) */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Our <span className="text-[#ED1D2B]">Services</span>
          </h1>

          {/* Subheading (Matched Contact Pattern) */}
          <p className="text-sm md:text-lg text-white max-w-3xl mx-auto leading-tight">
            Your security, backed by a team that has protected multiple sites nationwide.
          </p>

          {/* Description (Balanced for 70vh Layout) */}
          <div className="max-w-4xl mx-auto px-2">
            <p className="text-white/90 text-xs sm:text-sm md:text-base lg:text-lg">
              Explore our range of professional security services delivered by
              SIA-licensed professionals to safeguard your premises, personnel, and assets.
            </p>
          </div>

          {/* CTA Buttons (Same Responsive Behavior as Contact) */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link
              href="/contact-us"
              className="px-8 py-3 bg-[#ED1D2B] hover:bg-[#c01522] text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <FaShieldAlt /> Get Free Consultation
            </Link>

            <Link
              href="tel:03300434152"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 transition-all duration-300 transform hover:scale-105"
            >
              0330 043 4152
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}