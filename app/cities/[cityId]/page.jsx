"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaMapMarkerAlt,
  FaChevronRight,
  FaClock,
  FaUsers,
  FaBuilding,
  FaHardHat,
  FaDog,
  FaCar,
  FaBroom,
  FaLandmark,
  FaCity,
} from "react-icons/fa";
import Testimonials from "../../../components/common-components/Testimonials";
import AboutCTALight from "../../../components/common-components/AboutCTALight";

export default function CityDetailPage() {
  const { cityId } = useParams();
  const [city, setCity] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data based on the cities in the header
  useEffect(() => {
    const citiesData = {
      surrey: {
        id: "surrey",
        name: "Surrey",
        fullName: "Surrey Security Division",
        title: "SECURE SURVEYANCE IN SURRY",
        description:
          "Wise-K9 provides comprehensive security services in Surrey with specialized urban and suburban security expertise. Our team focuses on protecting residential areas, commercial districts, and transportation hubs throughout Surrey.",
        coverage:
          "Surrey County including Guildford, Woking, Epsom, and surrounding areas",
        services: [
          {
            name: "Manned Guarding",
            description:
              "Professional security personnel for various locations",
            icon: "shield",
          },
          {
            name: "Residential Security",
            description: "Protecting homes and residential complexes",
            icon: "building",
          },
          {
            name: "Corporate Security",
            description: "Security for offices and business parks",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for events and gatherings",
            icon: "users",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across Surrey",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 120, sites: 350, coverage: "24/7" },
        specialties: [
          "Residential Security",
          "Corporate Security",
          "Event Security",
          "Mobile Patrols",
        ],
        locations: [
          "Guildford",
          "Woking",
          "Epsom",
          "Surrey Hills",
          "M25 Corridor",
        ],
        certifications: ["SIA Licensed", "BSI Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-01.jpg",
        icon: "building",
        testimonials: [
          {
            text: "Outstanding service in our residential complex",
            author: "Property Manager",
          },
          {
            text: "Reliable and professional security team",
            author: "Homeowner",
          },
        ],
      },
      birmingham: {
        id: "birmingham",
        name: "Birmingham",
        fullName: "Birmingham Security Division",
        title: "BIRMINGHAM SECURITY EXPERTISE",
        description:
          "Wise-K9 delivers comprehensive security services across Birmingham with specialized urban security expertise and rapid response. We serve the second-largest UK city with tailored solutions for its diverse urban landscape.",
        coverage:
          "Birmingham Metropolitan Area including city center and suburbs",
        services: [
          {
            name: "Industrial Security",
            description: "Security for manufacturing and industrial sites",
            icon: "hardhat",
          },
          {
            name: "Urban Protection",
            description: "Security for city center and urban areas",
            icon: "building",
          },
          {
            name: "Transport Hubs",
            description: "Security for train stations and transport centers",
            icon: "mapmarker",
          },
          {
            name: "Shopping Centers",
            description: "Security for retail and shopping areas",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for concerts and events",
            icon: "users",
          },
          {
            name: "Canine Security",
            description: "K9 units for enhanced security",
            icon: "dog",
          },
        ],
        stats: { officers: 150, sites: 420, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Urban Protection",
          "Transport Hubs",
          "Shopping Centers",
        ],
        locations: [
          "City Center",
          "Jewellery Quarter",
          "Brindleyplace",
          "Birmingham Airport",
          "M6 Toll",
        ],
        certifications: ["SIA Licensed", "ISO 9001 Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-09.jpg",
        icon: "building",
        testimonials: [
          {
            text: "Excellent security for our shopping center",
            author: "Center Manager",
          },
          {
            text: "Professional service for our industrial site",
            author: "Operations Director",
          },
        ],
      },
      bristol: {
        id: "bristol",
        name: "Bristol",
        fullName: "Bristol Security Division",
        title: "BRISTOL MARITIME SECURITY SPECIALISTS",
        description:
          "Wise-K9 provides elite security services across Bristol with specialized port and maritime security expertise. Our team understands the unique challenges of this historic port city.",
        coverage: "Bristol City and Harbor areas",
        services: [
          {
            name: "Maritime Security",
            description: "Security for ports and waterways",
            icon: "mapmarker",
          },
          {
            name: "Corporate Security",
            description: "Security for businesses and offices",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for festivals and events",
            icon: "users",
          },
          {
            name: "Tourism Protection",
            description: "Security for tourist attractions",
            icon: "building",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the city",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 95, sites: 280, coverage: "24/7" },
        specialties: [
          "Maritime Security",
          "Corporate Security",
          "Event Security",
          "Tourism Protection",
        ],
        locations: [
          "Harbor",
          "City Center",
          "Airport",
          "University",
          "Festival Grounds",
        ],
        certifications: ["SIA Licensed", "Maritime Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-07.jpg",
        icon: "mapmarker",
        testimonials: [],
      },
      cardiff: {
        id: "cardiff",
        name: "Cardiff",
        fullName: "Cardiff Security Division",
        title: "MAKING SECURITY SOLUTIONS EASIER IN CARDIFF",
        description:
          "Wise-K9 positions itself as a reliable security partner dedicated to keeping assets and properties safe in Cardiff. We focus on providing unmatched security solutions for construction sites, events, and commercial facilities in the vibrant city of Cardiff.",
        coverage:
          "Cardiff and surrounding areas, under Wales regional coverage",
        services: [
          {
            name: "Construction Site Security",
            description:
              "Protecting construction sites, equipment, and ensuring work remains secure and undisturbed",
            icon: "hardhat",
          },
          {
            name: "Manned Security Guards",
            description:
              "Highly trained security personnel to protect premises",
            icon: "shield",
          },
          {
            name: "Event Security",
            description:
              "Security services for events allowing clients to focus on creating memorable experiences",
            icon: "users",
          },
          {
            name: "Canine Security",
            description:
              "Specially trained dogs for detection and security purposes",
            icon: "dog",
          },
          {
            name: "Mobile Patrol Security",
            description:
              "Routine checks and rapid response to dangerous situations",
            icon: "car",
          },
          {
            name: "Temporary Fencing",
            description:
              "Secure enclosures that create safe spaces while maintaining aesthetics",
            icon: "building",
          },
        ],
        stats: { officers: 80, sites: 220, coverage: "24/7" },
        specialties: [
          "Construction Security",
          "Event Security",
          "Canine Security",
          "Mobile Patrols",
        ],
        locations: [
          "City Center",
          "Cardiff Bay",
          "Stadiums",
          "Construction Zones",
          "Event Venues",
        ],
        certifications: ["SIA Approved Contractor", "Nationwide Reach"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-08.jpg",
        icon: "building",
        testimonials: [],
      },
      edinburgh: {
        id: "edinburgh",
        name: "Edinburgh",
        fullName: "Edinburgh Security Division",
        title: "EDINBURGH HISTORIC & FESTIVAL SECURITY",
        description:
          "Wise-K9 provides elite security services across Edinburgh with specialized historic site and festival security. We protect this UNESCO World Heritage city with expertise in cultural preservation.",
        coverage: "Edinburgh City and Royal Boroughs",
        services: [
          {
            name: "Historic Site Security",
            description: "Security for castles and historic sites",
            icon: "landmark",
          },
          {
            name: "Festival Security",
            description: "Security for international festivals",
            icon: "users",
          },
          {
            name: "Government Buildings",
            description: "Security for parliament and offices",
            icon: "building",
          },
          {
            name: "Tourism Protection",
            description: "Security for tourist areas",
            icon: "building",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the city",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 90, sites: 260, coverage: "24/7" },
        specialties: [
          "Historic Site Security",
          "Festival Security",
          "Government Buildings",
          "Tourism Protection",
        ],
        locations: [
          "Castle",
          "Royal Mile",
          "Festival Fringe",
          "Parliament",
          "Old Town",
        ],
        certifications: ["SIA Licensed", "Heritage Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-05.jpg",
        icon: "landmark",
        testimonials: [],
      },
      glasgow: {
        id: "glasgow",
        name: "Glasgow",
        fullName: "Glasgow Security Division",
        title: "GLASGOW INDUSTRIAL & ENTERTAINMENT SECURITY",
        description:
          "Wise-K9 delivers comprehensive security services across Glasgow with specialized industrial and entertainment security. We serve Scotland's largest city with tailored solutions.",
        coverage: "Glasgow Metropolitan Area",
        services: [
          {
            name: "Industrial Security",
            description: "Security for manufacturing sites",
            icon: "hardhat",
          },
          {
            name: "Entertainment Venues",
            description: "Security for concerts and clubs",
            icon: "users",
          },
          {
            name: "Corporate Security",
            description: "Security for offices and businesses",
            icon: "building",
          },
          {
            name: "Transport Hubs",
            description: "Security for stations and airports",
            icon: "mapmarker",
          },
          {
            name: "Event Security",
            description: "Security for events and conferences",
            icon: "users",
          },
          {
            name: "Canine Security",
            description: "K9 units for enhanced security",
            icon: "dog",
          },
        ],
        stats: { officers: 110, sites: 320, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Entertainment Venues",
          "Corporate Security",
          "Transport Hubs",
        ],
        locations: [
          "City Center",
          "SECC",
          "Airport",
          "University",
          "Shopping Centers",
        ],
        certifications: ["SIA Licensed", "Entertainment Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-04.jpg",
        icon: "building",
        testimonials: [],
      },
      liverpool: {
        id: "liverpool",
        name: "Liverpool",
        fullName: "Liverpool Security Division",
        title: "LIVERPOOL PORT & MUSIC CITY SECURITY",
        description:
          "Wise-K9 provides professional security services across Liverpool with specialized port and music venue security. We protect this iconic city known for its maritime heritage and musical legacy.",
        coverage: "Liverpool City and Merseyside",
        services: [
          {
            name: "Port Security",
            description: "Security for docks and shipping",
            icon: "mapmarker",
          },
          {
            name: "Music Venues",
            description: "Security for concerts and festivals",
            icon: "users",
          },
          {
            name: "Corporate Security",
            description: "Security for businesses",
            icon: "building",
          },
          {
            name: "Tourism Protection",
            description: "Security for tourist attractions",
            icon: "building",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the city",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 100, sites: 290, coverage: "24/7" },
        specialties: [
          "Port Security",
          "Music Venues",
          "Corporate Security",
          "Tourism Protection",
        ],
        locations: [
          "Docks",
          "Albert Dock",
          "Stadiums",
          "Music Venues",
          "City Center",
        ],
        certifications: ["SIA Licensed", "Port Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-06.jpg",
        icon: "mapmarker",
        testimonials: [],
      },
      london: {
        id: "london",
        name: "London",
        fullName: "London Security Division",
        title: "LONDON ELITE URBAN SECURITY",
        description:
          "Wise-K9 provides elite security services across all London boroughs with specialized urban security expertise and rapid response. We serve the capital with the highest security standards.",
        coverage: "Greater London",
        services: [
          {
            name: "Corporate Security",
            description: "Security for financial district",
            icon: "building",
          },
          {
            name: "Retail Protection",
            description: "Security for shopping areas",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for events and ceremonies",
            icon: "users",
          },
          {
            name: "VIP Protection",
            description: "Personal security services",
            icon: "shield",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across London",
            icon: "car",
          },
          {
            name: "Canine Security",
            description: "K9 units for enhanced security",
            icon: "dog",
          },
        ],
        stats: { officers: 350, sites: 1200, coverage: "24/7" },
        specialties: [
          "Corporate Security",
          "Retail Protection",
          "Event Security",
          "VIP Protection",
        ],
        locations: ["City", "Westminster", "West End", "Docklands", "Heathrow"],
        certifications: ["SIA Licensed", "Metropolitan Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-07.jpg",
        icon: "city",
        testimonials: [
          {
            text: "Exceptional service for our corporate headquarters",
            author: "Security Director",
          },
          {
            text: "Reliable and professional team",
            author: "Facilities Manager",
          },
        ],
      },
      manchester: {
        id: "manchester",
        name: "Manchester",
        fullName: "Manchester Security Division",
        title: "MANCHESTER SPORTS & MEDIA SECURITY",
        description:
          "Wise-K9 delivers comprehensive security services across Manchester with specialized sports and media security. We serve this vibrant city with expertise in entertainment and corporate security.",
        coverage: "Manchester Metropolitan Area",
        services: [
          {
            name: "Sports Venue Security",
            description: "Security for stadiums and arenas",
            icon: "users",
          },
          {
            name: "Media Events",
            description: "Security for TV and film productions",
            icon: "building",
          },
          {
            name: "Corporate Security",
            description: "Security for offices and business parks",
            icon: "building",
          },
          {
            name: "Transport Hubs",
            description: "Security for stations and airports",
            icon: "mapmarker",
          },
          {
            name: "Event Security",
            description: "Security for conferences and events",
            icon: "users",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 130, sites: 380, coverage: "24/7" },
        specialties: [
          "Sports Venue Security",
          "Media Events",
          "Corporate Security",
          "Transport Hubs",
        ],
        locations: [
          "Old Trafford",
          "Etihad Stadium",
          "MediaCityUK",
          "Airport",
          "City Center",
        ],
        certifications: ["SIA Licensed", "Sports Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-09.jpg",
        icon: "building",
        testimonials: [],
      },
      newcastle: {
        id: "newcastle",
        name: "Newcastle",
        fullName: "Newcastle Security Division",
        title: "NEWCASTLE PORT & UNIVERSITY SECURITY",
        description:
          "Wise-K9 provides professional security services across Newcastle with specialized port and university security. We serve this historic city with expertise in education and maritime security.",
        coverage: "Newcastle & Tyne and Wear",
        services: [
          {
            name: "Port Security",
            description: "Security for shipping and docks",
            icon: "mapmarker",
          },
          {
            name: "University Campuses",
            description: "Security for educational institutions",
            icon: "building",
          },
          {
            name: "Corporate Security",
            description: "Security for businesses",
            icon: "building",
          },
          {
            name: "Nightlife Security",
            description: "Security for bars and clubs",
            icon: "users",
          },
          {
            name: "Event Security",
            description: "Security for events and festivals",
            icon: "users",
          },
          {
            name: "Canine Security",
            description: "K9 units for enhanced security",
            icon: "dog",
          },
        ],
        stats: { officers: 85, sites: 240, coverage: "24/7" },
        specialties: [
          "Port Security",
          "University Campuses",
          "Corporate Security",
          "Nightlife Security",
        ],
        locations: [
          "Port",
          "University",
          "City Center",
          "Night Quarter",
          "Stadium",
        ],
        certifications: ["SIA Licensed", "Education Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-04.jpg",
        icon: "mapmarker",
        testimonials: [],
      },
      sheffield: {
        id: "sheffield",
        name: "Sheffield",
        fullName: "Sheffield Security Division",
        title: "SHEFFIELD INDUSTRIAL & RESIDENTIAL SECURITY",
        description:
          "Wise-K9 delivers elite security services across Sheffield with specialized steel industry and residential security. We serve this industrial city with expertise in manufacturing and community protection.",
        coverage: "Sheffield City & South Yorkshire",
        services: [
          {
            name: "Industrial Security",
            description: "Security for manufacturing sites",
            icon: "hardhat",
          },
          {
            name: "Residential Security",
            description: "Security for housing estates",
            icon: "building",
          },
          {
            name: "Corporate Security",
            description: "Security for offices and businesses",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for events and festivals",
            icon: "users",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the city",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 95, sites: 270, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Residential Security",
          "Corporate Security",
          "Event Security",
        ],
        locations: [
          "Steel Works",
          "University",
          "City Center",
          "Residential Areas",
          "Shopping Centers",
        ],
        certifications: ["SIA Licensed", "Industrial Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-06.jpg",
        icon: "building",
        testimonials: [],
      },
      york: {
        id: "york",
        name: "York",
        fullName: "York Security Division",
        title: "YORK HISTORIC & TOURISM SECURITY",
        description:
          "Wise-K9 provides professional security services across York with specialized historic and tourism security. We protect this medieval city with expertise in heritage preservation and visitor safety.",
        coverage: "York City & Surrounds",
        services: [
          {
            name: "Historic Site Security",
            description: "Security for ancient buildings",
            icon: "landmark",
          },
          {
            name: "Tourism Protection",
            description: "Security for visitor attractions",
            icon: "building",
          },
          {
            name: "Retail Security",
            description: "Security for shops and markets",
            icon: "building",
          },
          {
            name: "Event Security",
            description: "Security for festivals and events",
            icon: "users",
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the city",
            icon: "car",
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: "broom",
          },
        ],
        stats: { officers: 65, sites: 180, coverage: "24/7" },
        specialties: [
          "Historic Site Security",
          "Tourism Protection",
          "Retail Security",
          "Event Security",
        ],
        locations: [
          "Minster",
          "City Walls",
          "Museum Gardens",
          "Shambles",
          "Railway Station",
        ],
        certifications: ["SIA Licensed", "Heritage Security Certified"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-09.jpg",
        icon: "landmark",
        testimonials: [],
      },
    };

    const selectedCity = citiesData[cityId];

    if (selectedCity) {
      setCity(selectedCity);
    }

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  }, [cityId]);

  // Function to render the appropriate icon based on the icon name
  const renderIcon = (iconName, className = "text-xl") => {
    switch (iconName) {
      case "shield":
        return <FaShieldAlt className={className} />;
      case "mapmarker":
        return <FaMapMarkerAlt className={className} />;
      case "chevron":
        return <FaChevronRight className={className} />;
      case "clock":
        return <FaClock className={className} />;
      case "users":
        return <FaUsers className={className} />;
      case "building":
        return <FaBuilding className={className} />;
      case "hardhat":
        return <FaHardHat className={className} />;
      case "dog":
        return <FaDog className={className} />;
      case "car":
        return <FaCar className={className} />;
      case "broom":
        return <FaBroom className={className} />;
      case "landmark":
        return <FaLandmark className={className} />;
      case "city":
        return <FaCity className={className} />;
      default:
        return <FaShieldAlt className={className} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  if (isLoading || !city) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#ED1C2A] mx-auto mb-4"></div>
          <p className="text-gray-800 text-xl">
            Loading {cityId?.replace("-", " ")}...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 text-gray-800">
      {/* Hero Section */}
      <div className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${city.image})` }}
          ></div>
          {/* Dark overlay for better text contrast */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              <span className="text-[#ED1C2A]">{city.name}</span> Security
              Services
            </h1>
            <p className="text-xl text-white mb-6">
              {city.title}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
                {renderIcon("shield", "text-[#ED1C2A]")}
                <span>{city.stats.officers} Officers</span>
              </div>
              <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
                {renderIcon("mapmarker", "text-[#ED1C2A]")}
                <span>{city.coverage}</span>
              </div>
              <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
                {renderIcon("clock", "text-[#ED1C2A]")}
                <span>{city.stats.coverage}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Description and Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-12"
              >
                <h2 className="text-3xl font-bold mb-6 text-[#ED1C2A]">
                  About Our {city.name} Services
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {city.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-[#ED1C2A]">
                      Coverage Area
                    </h3>
                    <p className="text-gray-700">{city.coverage}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-[#ED1C2A]">
                      Key Locations
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {city.locations.slice(0, 4).map((location, idx) => (
                        <span
                          key={idx}
                          className="bg-[#ED1C2A]/10 text-[#ED1C2A] px-3 py-1 rounded-full text-sm"
                        >
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Services Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <h2 className="text-3xl font-bold mb-8 text-[#ED1C2A]">
                  Our Services in {city.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {city.services.map((service, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#ED1C2A]/50 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="mt-1">
                          {renderIcon(service.icon, "text-[#ED1C2A] text-xl")}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">
                            {service.name}
                          </h3>
                          <p className="text-gray-700">{service.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Testimonials */}
              {city.testimonials.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-12"
                >
                  <h2 className="text-3xl font-bold mb-8 text-[#ED1C2A]">
                    Client Testimonials
                  </h2>
                  <div className="space-y-6">
                    {city.testimonials.map((testimonial, index) => (
                      <div
                        key={index}
                        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
                      >
                        <p className="text-gray-700 italic mb-4">
                          "{testimonial.text}"
                        </p>
                        <p className="text-[#ED1C2A] font-bold">
                          - {testimonial.author}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl p-6 mb-8 border border-gray-200 shadow-sm"
              >
                <h3 className="text-2xl font-bold mb-6 text-center text-[#ED1C2A]">
                  City Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Security Officers</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {city.stats.officers}+
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Protected Sites</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {city.stats.sites}+
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Coverage</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {city.stats.coverage}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Specialties</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {city.specialties.length}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl p-6 mb-8 border border-gray-200 shadow-sm"
              >
                <h3 className="text-2xl font-bold mb-6 text-center text-[#ED1C2A]">
                  Certifications
                </h3>
                <div className="space-y-3">
                  {city.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {renderIcon("shield", "text-[#ED1C2A]")}
                      <span className="text-gray-700">{cert}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
              >
                <h3 className="text-2xl font-bold mb-6 text-center text-[#ED1C2A]">
                  Contact Us
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {renderIcon("shield", "text-[#ED1C2A]")}
                    <span className="text-gray-700">
                      Phone: {city.contact.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {renderIcon("shield", "text-[#ED1C2A]")}
                    <span className="text-gray-700">
                      Email: {city.contact.email}
                    </span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="w-full mt-6 block bg-gradient-to-r from-[#ED1C2A] to-red-700 hover:from-red-700 hover:to-[#ED1C2A] text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 text-center"
                >
                  Get a Quote
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {/* <div className="py-20 bg-gradient-to-r from-[#ED1C2A] to-red-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Secure Your Property in {city.name}</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our SIA-licensed security professionals are ready to protect your assets in {city.name}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-[#ED1C2A] hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg"
              >
                Contact Us Today
              </Link>
              <Link 
                href="/services"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#ED1C2A] font-bold py-3 px-8 rounded-full transition-all duration-300"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </div> */}
      <Testimonials />
      <AboutCTALight />
    </div>
  );
}
