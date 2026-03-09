"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  FaHome,
  FaInfoCircle,
  FaEnvelope,
  FaConciergeBell,
  FaMapMarkedAlt,
  FaCity,
  FaEllipsisH,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaShieldAlt,
  FaHardHat,
  FaUsers,
  FaUserTie,
  FaDog,
  FaCar,
  FaBroom,
  FaBuilding,
  FaLandmark,
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa";

export default function NewHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openServices, setOpenServices] = useState(false);
  const [openRegions, setOpenRegions] = useState(false);
  const [openCities, setOpenCities] = useState(false);
  const [openSectors, setOpenSectors] = useState(false);
  const [openMore, setOpenMore] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const iconMap = {
    Home: FaHome,
    About: FaInfoCircle,
    Contact: FaEnvelope,
    Services: FaConciergeBell,
    Regions: FaMapMarkedAlt,
    Cities: FaCity,
    More: FaEllipsisH,
  };

  const navItems = [
    { href: "/", label: "Home", icon: FaHome },
    { href: "/about-us", label: "About", icon: FaInfoCircle },
    { href: "/contact-us", label: "Contact", icon: FaEnvelope },
  ];

  const servicesDropdown = [
    {
      href: "/services/canine-security",
      label: "Canine Security",
      icon: FaDog,
    },
    {
      href: "/services/manned-guards",
      label: "Manned Guarding",
      icon: FaShieldAlt,
    },
    {
      href: "/services/construction-security",
      label: "Construction Security",
      icon: FaHardHat,
    },
    {
      href: "/services/event-security",
      label: "Event Security",
      icon: FaUsers,
    },

    { href: "/services/mobile-patrols", label: "Mobile Patrols", icon: FaCar },
    {
      href: "/services/temporary-staff",
      label: "Temporary Staff Support",
      icon: FaUserTie,
    },

    {
      href: "/services/cleaning-staffing",
      label: "Cleaning & Staffing",
      icon: FaBroom,
    },
  ];

  const regionsDropdown = [
    { href: "/regions/london", label: "London", icon: FaBuilding },
    { href: "/regions/scotland", label: "Scotland", icon: FaLandmark },
    { href: "/regions/east-england", label: "East England", icon: FaBuilding },
    { href: "/regions/wales", label: "Wales", icon: FaLandmark },
    { href: "/regions/west-midland", label: "West Midland", icon: FaBuilding },
    { href: "/regions/east-midland", label: "East Midland", icon: FaBuilding },
    { href: "/regions/north-east", label: "North East", icon: FaBuilding },
    { href: "/regions/south-east", label: "South East", icon: FaBuilding },
    { href: "/regions/south-west", label: "South West", icon: FaBuilding },
    {
      href: "/regions/yorkshire",
      label: "Yorkshire & Humber",
      icon: FaBuilding,
    },
  ];

  const citiesDropdown = [
    { href: "/cities/surrey", label: "Surrey", icon: FaBuilding },
    { href: "/cities/birmingham", label: "Birmingham", icon: FaBuilding },
    { href: "/cities/bristol", label: "Bristol", icon: FaBuilding },
    { href: "/cities/cardiff", label: "Cardiff", icon: FaBuilding },
    { href: "/cities/edinburgh", label: "Edinburgh", icon: FaBuilding },
    { href: "/cities/glasgow", label: "Glasgow", icon: FaBuilding },
    { href: "/cities/liverpool", label: "Liverpool", icon: FaBuilding },
    { href: "/cities/london", label: "London", icon: FaBuilding },
    { href: "/cities/manchester", label: "Manchester", icon: FaBuilding },
    { href: "/cities/newcastle", label: "Newcastle", icon: FaBuilding },
    { href: "/cities/sheffield", label: "Sheffield", icon: FaBuilding },
    { href: "/cities/york", label: "York", icon: FaBuilding },
  ];

  const sectorsDropdown = [
    {
      href: "/sectors/construction-security",
      label: "Construction Security",
      icon: FaHardHat,
    },
    {
      href: "/sectors/warehouse-security",
      label: "Warehouse Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/retail-security",
      label: "Retail Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/student-accommodation-security",
      label: "Student Accommodation Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/gatehouse-security",
      label: "Gatehouse Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/hotel-security",
      label: "Hotel Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/care-home-security",
      label: "Care Home Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/airport-security",
      label: "Airport Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/concierge-security",
      label: "Concierge Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/university-security",
      label: "University Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/holiday-park-security",
      label: "Holiday Park Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/car-park-security",
      label: "Car Park Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/public-sector-security",
      label: "Public Sector Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/leisure-services-security",
      label: "Leisure Services Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/business-park-security",
      label: "Business Park Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/factory-security",
      label: "Factory Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/vacant-property-security",
      label: "Vacant Property Security",
      icon: FaBuilding,
    },
    {
      href: "/sectors/logistics-security",
      label: "Logistics Security",
      icon: FaBuilding,
    },
  ];

  const moreDropdown = [
    { href: "/accreditations", label: "Accreditations", icon: FaGraduationCap },
    { href: "/blogs", label: "Blogs", icon: FaLandmark },
    { href: "/careers", label: "Career", icon: FaBriefcase },
  ];

  // Mobile bottom navigation items
  const bottomNavItems = [
    { href: "/", label: "Home", icon: FaHome },
    { href: "/about-us", label: "About", icon: FaInfoCircle },
    { href: "/contact-us", label: "Contact", icon: FaEnvelope },
    { href: "/services", label: "Services", icon: FaConciergeBell },
    // { href: "/sectors", label: "Sectors", icon: FaBuilding },
  ];

  return (
    <>
      {/* Desktop & Mobile Header */}
      <header
        id="new-header"
        className={`sticky top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/30 backdrop-blur-lg border-b border-white/20 text-white"
            : "bg-black text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile: Logo centered */}
            <div className="flex md:hidden justify-center">
              <div className="w-40 h-16 relative flex items-center">
                <Link href={"/"}>
                  <Image
                    src="/logos/wise-k9-logo1.gif"
                    width={200}
                    height={60}
                    alt="Wise-k9 Security Services | Certified Security Licence Gaurds"
                    className="object-contain max-w-full max-h-full"
                    priority
                  />
                </Link>
              </div>
            </div>

            {/* Desktop Logo (left) */}
            <div className="hidden md:block">
              <div className="w-40 h-16 relative flex items-center">
                <Link href={"/"}>
                  <Image
                    src="/logos/wise-k9-logo1.gif"
                    width={200}
                    height={60}
                    alt="Wise-k9 Security Services | Certified Security Licence Gaurds"
                    className="object-contain max-w-full max-h-full"
                    priority
                  />
                </Link>
              </div>
            </div>

            {/* Desktop Navigation Container */}
            <div className="hidden md:flex items-center">
              <nav className="flex items-center space-x-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group relative px-4 py-2 text-sm font-bold transition-all ${
                        isActive ? "text-[#ED1C2A]" : "hover:text-[#ED1C2A]"
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <Icon className="mb-1 text-lg group-hover:text-[#ED1C2A] transition-colors" />
                        <span className="group-hover:text-[#ED1C2A] transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <span
                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#ED1C2A] transform ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        } group-hover:scale-x-100 transition-transform origin-left`}
                      />
                    </Link>
                  );
                })}

                {/* Services Dropdown */}
                <div className="relative group">
                  <Link href={"/services"}>
                    <button
                      className={`flex flex-col items-center px-4 py-2 text-sm font-bold transition-colors ${
                        pathname === "/services" ||
                        pathname.startsWith("/services/")
                          ? "text-[#ED1C2A]"
                          : "hover:text-[#ED1C2A]"
                      }`}
                      onMouseEnter={() => setOpenServices(true)}
                      onMouseLeave={() => setOpenServices(false)}
                    >
                      <FaConciergeBell
                        className={`mb-1 text-lg transition-colors ${
                          pathname === "/services" ||
                          pathname.startsWith("/services/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      />
                      <span
                        className={`flex items-center transition-colors ${
                          pathname === "/services" ||
                          pathname.startsWith("/services/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      >
                        Services
                        <FaChevronDown className="ml-1 text-xs transition-transform group-hover:rotate-180" />
                      </span>
                    </button>
                  </Link>

                  <div
                    className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-64 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 ${
                      scrolled
                        ? "bg-white border border-gray-200"
                        : "bg-white border border-gray-200"
                    } z-50`}
                    onMouseEnter={() => setOpenServices(true)}
                    onMouseLeave={() => setOpenServices(false)}
                  >
                    <div className="py-3">
                      {servicesDropdown.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium ${
                              scrolled ? "text-gray-700" : "text-gray-700"
                            } hover:text-[#ED1C2A] hover:bg-[#ED1C2A]/10 transition-all flex items-center`}
                          >
                            <Icon className="mr-3 text-[#ED1C2A]" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sectors Dropdown */}
                {/* <div className="relative group">
                  <Link href={"/sectors"}>
                    <button
                      className={`flex flex-col items-center px-4 py-2 text-sm font-bold transition-colors ${
                        pathname === "/sectors" ||
                        pathname.startsWith("/sectors/")
                          ? "text-[#ED1C2A]"
                          : "hover:text-[#ED1C2A]"
                      }`}
                      onMouseEnter={() => setOpenSectors(true)}
                      onMouseLeave={() => setOpenSectors(false)}
                    >
                      <FaBuilding
                        className={`mb-1 text-lg transition-colors ${
                          pathname === "/sectors" ||
                          pathname.startsWith("/sectors/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      />
                      <span
                        className={`flex items-center transition-colors ${
                          pathname === "/sectors" ||
                          pathname.startsWith("/sectors/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      >
                        Sectors
                        <FaChevronDown className="ml-1 text-xs transition-transform group-hover:rotate-180" />
                      </span>
                    </button>
                  </Link>

                  <div
                    className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-64 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 ${
                      scrolled
                        ? "bg-white border border-gray-200"
                        : "bg-white border border-gray-200"
                    } z-50`}
                    onMouseEnter={() => setOpenSectors(true)}
                    onMouseLeave={() => setOpenSectors(false)}
                  >
                    <div className="py-3">
                      {sectorsDropdown.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium ${
                              scrolled ? "text-gray-700" : "text-gray-700"
                            } hover:text-[#ED1C2A] hover:bg-[#ED1C2A]/10 transition-all flex items-center`}
                          >
                            <Icon className="mr-3 text-[#ED1C2A]" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div> */}

                {/* Regions Dropdown */}
                <div className="relative group">
                  <Link href={"/regions"}>
                    <button
                      className={`flex flex-col items-center px-4 py-2 text-sm font-bold transition-colors ${
                        pathname === "/regions" ||
                        pathname.startsWith("/regions/")
                          ? "text-[#ED1C2A]"
                          : "hover:text-[#ED1C2A]"
                      }`}
                      onMouseEnter={() => setOpenRegions(true)}
                      onMouseLeave={() => setOpenRegions(false)}
                    >
                      <FaMapMarkedAlt
                        className={`mb-1 text-lg transition-colors ${
                          pathname === "/regions" ||
                          pathname.startsWith("/regions/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      />
                      <span
                        className={`flex items-center transition-colors ${
                          pathname === "/regions" ||
                          pathname.startsWith("/regions/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      >
                        Regions
                        <FaChevronDown className="ml-1 text-xs transition-transform group-hover:rotate-180" />
                      </span>
                    </button>
                  </Link>
                  <div
                    className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-64 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 ${
                      scrolled
                        ? "bg-white border border-gray-200"
                        : "bg-white border border-gray-200"
                    } z-50`}
                    onMouseEnter={() => setOpenRegions(true)}
                    onMouseLeave={() => setOpenRegions(false)}
                  >
                    <div className="py-3">
                      {regionsDropdown.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium ${
                              scrolled ? "text-gray-700" : "text-gray-700"
                            } hover:text-[#ED1C2A] hover:bg-[#ED1C2A]/10 transition-all flex items-center`}
                          >
                            <Icon className="mr-3 text-[#ED1C2A]" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Cities Dropdown */}
                <div className="relative group">
                  <Link href={"/cities"}>
                    <button
                      className={`flex flex-col items-center px-4 py-2 text-sm font-bold transition-colors ${
                        pathname === "/cities" ||
                        pathname.startsWith("/cities/")
                          ? "text-[#ED1C2A]"
                          : "hover:text-[#ED1C2A]"
                      }`}
                      onMouseEnter={() => setOpenCities(true)}
                      onMouseLeave={() => setOpenCities(false)}
                    >
                      <FaCity
                        className={`mb-1 text-lg transition-colors ${
                          pathname === "/cities" ||
                          pathname.startsWith("/cities/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      />
                      <span
                        className={`flex items-center transition-colors ${
                          pathname === "/cities" ||
                          pathname.startsWith("/cities/")
                            ? "text-[#ED1C2A]"
                            : "group-hover:text-[#ED1C2A]"
                        }`}
                      >
                        Cities
                        <FaChevronDown className="ml-1 text-xs transition-transform group-hover:rotate-180" />
                      </span>
                    </button>
                  </Link>

                  <div
                    className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-64 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 ${
                      scrolled
                        ? "bg-white border border-gray-200"
                        : "bg-white border border-gray-200"
                    } z-50`}
                    onMouseEnter={() => setOpenCities(true)}
                    onMouseLeave={() => setOpenCities(false)}
                  >
                    <div className="py-3">
                      {citiesDropdown.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium ${
                              scrolled ? "text-gray-700" : "text-gray-700"
                            } hover:text-[#ED1C2A] hover:bg-[#ED1C2A]/10 transition-all flex items-center`}
                          >
                            <Icon className="mr-3 text-[#ED1C2A]" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* More Dropdown */}
                <div className="relative group">
                  <button
                    className={`flex flex-col items-center px-4 py-2 text-sm font-bold transition-colors ${
                      pathname === "/accreditations" ||
                      pathname === "/blogs" ||
                      pathname === "/careers"
                        ? "text-[#ED1C2A]"
                        : "hover:text-[#ED1C2A]"
                    }`}
                    onMouseEnter={() => setOpenMore(true)}
                    onMouseLeave={() => setOpenMore(false)}
                  >
                    <FaEllipsisH
                      className={`mb-1 text-lg transition-colors ${
                        pathname === "/accreditations" ||
                        pathname === "/blogs" ||
                        pathname === "/careers"
                          ? "text-[#ED1C2A]"
                          : "group-hover:text-[#ED1C2A]"
                      }`}
                    />
                    <span
                      className={`flex items-center transition-colors ${
                        pathname === "/accreditations" ||
                        pathname === "/blogs" ||
                        pathname === "/careers"
                          ? "text-[#ED1C2A]"
                          : "group-hover:text-[#ED1C2A]"
                      }`}
                    >
                      More
                      <FaChevronDown className="ml-1 text-xs transition-transform group-hover:rotate-180" />
                    </span>
                  </button>

                  <div
                    className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-full mt-2 w-56 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 ${
                      scrolled
                        ? "bg-white border border-gray-200"
                        : "bg-white border border-gray-200"
                    } z-50`}
                    onMouseEnter={() => setOpenMore(true)}
                    onMouseLeave={() => setOpenMore(false)}
                  >
                    <div className="py-3">
                      {moreDropdown.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium ${
                              scrolled ? "text-gray-700" : "text-gray-700"
                            } hover:text-[#ED1C2A] hover:bg-[#ED1C2A]/10 transition-all flex items-center`}
                          >
                            <Icon className="mr-3 text-[#ED1C2A]" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </nav>

              {/* Get a Quote Button - Far Right */}
              <Link
                href="/contact-us"
                className="ml-20 px-8 py-3 bg-[#ED1C2A] text-white text-base font-bold rounded-full border-2 border-transparent hover:bg-transparent hover:border-[#ED1C2A] transition-all duration-300"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile Hamburger - Right Side */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden z-50 relative"
            >
              <FaBars className="text-2xl text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Sidebar */}
      <div
        className={`fixed inset-y-0 right-0 w-80 max-w-full ${
          scrolled ? "bg-black/80 backdrop-blur-lg" : "bg-black"
        } text-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="w-44 h-24 relative">
              <Link href={"/"}>
                <Image
                  src="/logos/wise-k9-logo1.gif"
                  width={180}
                  height={70}
                  alt="Wise-k9 Security Services | Certified Security Licence Gaurds"
                  className="object-contain h-full w-full"
                />
              </Link>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl hover:text-[#ED1C2A] transition-colors"
            >
              <FaTimes />
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 px-6 py-8 space-y-6 overflow-y-auto">
            {/* Main Links */}
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-4 text-lg font-semibold transition-colors group ${
                    isActive ? "text-[#ED1C2A]" : "hover:text-[#ED1C2A]"
                  }`}
                >
                  <Icon className="text-2xl group-hover:scale-110 transition-transform" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Services - Expandable */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setOpenServices(!openServices)}
                className={`flex items-center justify-between w-full text-left text-lg font-semibold transition-colors ${
                  pathname === "/services" || pathname.startsWith("/services/")
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <FaConciergeBell
                    className={`text-2xl ${
                      pathname === "/services" ||
                      pathname.startsWith("/services/")
                        ? "text-[#ED1C2A]"
                        : ""
                    }`}
                  />
                  <Link href={"/services"}>
                    <span>Services</span>
                  </Link>
                </div>
                <FaChevronDown
                  className={`text-xl transition-transform ${openServices ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${
                  openServices ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {servicesDropdown.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 pl-12 text-gray-300 hover:text-[#ED1C2A] transition-colors flex items-center"
                    >
                      <Icon className="mr-2 text-[#ED1C2A]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Sectors - Expandable */}
            {/* <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setOpenSectors(!openSectors)}
                className={`flex items-center justify-between w-full text-left text-lg font-semibold transition-colors ${
                  pathname === "/sectors" || pathname.startsWith("/sectors/")
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <FaBuilding
                    className={`text-2xl ${
                      pathname === "/sectors" ||
                      pathname.startsWith("/sectors/")
                        ? "text-[#ED1C2A]"
                        : ""
                    }`}
                  />
                  <span>Sectors</span>
                </div>
                <FaChevronDown
                  className={`text-xl transition-transform ${openSectors ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${
                  openSectors ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {sectorsDropdown.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 pl-12 text-gray-300 hover:text-[#ED1C2A] transition-colors flex items-center"
                    >
                      <Icon className="mr-2 text-[#ED1C2A]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div> */}

            {/* Regions - Expandable */}
            {/* <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setOpenRegions(!openRegions)}
                className={`flex items-center justify-between w-full text-left text-lg font-semibold transition-colors ${
                  pathname === "/regions" || pathname.startsWith("/regions/")
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <FaMapMarkedAlt
                    className={`text-2xl ${
                      pathname === "/regions" ||
                      pathname.startsWith("/regions/")
                        ? "text-[#ED1C2A]"
                        : ""
                    }`}
                  />
                  <span>Regions</span>
                </div>
                <FaChevronDown
                  className={`text-xl transition-transform ${openRegions ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${
                  openRegions ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {regionsDropdown.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 pl-12 text-gray-300 hover:text-[#ED1C2A] transition-colors flex items-center"
                    >
                      <Icon className="mr-2 text-[#ED1C2A]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div> */}

            {/* Cities - Expandable */}
            {/* <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setOpenCities(!openCities)}
                className={`flex items-center justify-between w-full text-left text-lg font-semibold transition-colors ${
                  pathname === "/cities" || pathname.startsWith("/cities/")
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <FaCity
                    className={`text-2xl ${
                      pathname === "/cities" || pathname.startsWith("/cities/")
                        ? "text-[#ED1C2A]"
                        : ""
                    }`}
                  />
                  <span>Cities</span>
                </div>
                <FaChevronDown
                  className={`text-xl transition-transform ${openCities ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${
                  openCities ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {citiesDropdown.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 pl-12 text-gray-300 hover:text-[#ED1C2A] transition-colors flex items-center"
                    >
                      <Icon className="mr-2 text-[#ED1C2A]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div> */}

            {/* More - Expandable */}
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setOpenMore(!openMore)}
                className={`flex items-center justify-between w-full text-left text-lg font-semibold transition-colors ${
                  pathname === "/accreditations" ||
                  pathname === "/blogs" ||
                  pathname === "/careers"
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <FaEllipsisH
                    className={`text-2xl ${
                      pathname === "/accreditations" ||
                      pathname === "/blogs" ||
                      pathname === "/careers"
                        ? "text-[#ED1C2A]"
                        : ""
                    }`}
                  />
                  <span>More</span>
                </div>
                <FaChevronDown
                  className={`text-xl transition-transform ${openMore ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`mt-3 space-y-2 overflow-hidden transition-all duration-300 ${
                  openMore ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {moreDropdown.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 pl-12 text-gray-300 hover:text-[#ED1C2A] transition-colors flex items-center"
                    >
                      <Icon className="mr-2 text-[#ED1C2A]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500"
        />
      )}

      {/* Mobile Bottom Navigation Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 ${
          scrolled
            ? "bg-white/20 backdrop-blur-lg border-t border-white/30"
            : "bg-black border-t border-gray-700"
        } z-30 md:hidden`}
      >
        <div className="grid grid-cols-5 py-2">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 transition-colors group ${
                  scrolled ? "text-gray-200" : "text-gray-200"
                } ${
                  pathname === item.href
                    ? "text-[#ED1C2A]"
                    : "hover:text-[#ED1C2A]"
                }`}
              >
                <Icon className="text-xl mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
