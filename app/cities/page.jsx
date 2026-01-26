"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaMapMarkerAlt,
  FaChevronRight,
  FaGlobeEurope,
  FaLandmark,
  FaBuilding,
  FaCity,
  FaClock,
  FaUsers,
} from "react-icons/fa";
import CityCard from "../../components/city-components/CityCard";
import CityStats from "../../components/city-components/CityStats";
import CityHero from "../../components/city-components/CityHero";
import Testimonials from "../../components/common-components/Testimonials";
import AboutCTALight from "../../components/common-components/AboutCTALight";

export default function CitiesPage() {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // City data based on the cities in the header
  useEffect(() => {
    const mockCitiesData = [
      {
        id: "surrey",
        name: "Surrey",
        fullName: "Surrey Security Division",
        description:
          "Professional security services across Surrey with specialized urban and suburban security expertise.",
        coverage: "Surrey County",
        services: [
          "Corporate Security",
          "Retail Protection",
          "Event Security",
          "Residential Security",
        ],
        image: "/assets2/Location-01.jpg",
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 350, officers: 120, coverage: "24/7" },
        specialties: [
          "Corporate Security",
          "Retail Protection",
          "Residential Security",
          "Event Security",
        ],
      },
      {
        id: "birmingham",
        name: "Birmingham",
        fullName: "Birmingham Security Division",
        description:
          "Comprehensive security services across Birmingham with specialized urban security expertise and rapid response.",
        coverage: "Birmingham Metropolitan Area",
        services: [
          "Industrial Security",
          "Urban Protection",
          "Transport Hubs",
          "Shopping Centers",
        ],
        image: "/assets2/Location-09.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 420, officers: 150, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Urban Protection",
          "Transport Hubs",
          "Shopping Centers",
        ],
      },
      {
        id: "bristol",
        name: "Bristol",
        fullName: "Bristol Security Division",
        description:
          "Elite security services across Bristol with specialized port and maritime security expertise.",
        coverage: "Bristol City & Surrounds",
        services: [
          "Maritime Security",
          "Corporate Security",
          "Event Security",
          "Tourism Protection",
        ],
        image: "/assets2/Location-07.jpg",
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 280, officers: 95, coverage: "24/7" },
        specialties: [
          "Maritime Security",
          "Corporate Security",
          "Event Security",
          "Tourism Protection",
        ],
      },
      {
        id: "cardiff",
        name: "Cardiff",
        fullName: "Cardiff Security Division",
        description:
          "Professional security services across Cardiff with specialized government and cultural site security.",
        coverage: "Cardiff Capital City",
        services: [
          "Government Security",
          "Cultural Sites",
          "Retail Protection",
          "Event Security",
        ],
        image: "/assets2/Location-08.jpg",
        icon: <FaLandmark className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 220, officers: 80, coverage: "24/7" },
        specialties: [
          "Government Security",
          "Cultural Sites",
          "Retail Protection",
          "Event Security",
        ],
      },
      {
        id: "edinburgh",
        name: "Edinburgh",
        fullName: "Edinburgh Security Division",
        description:
          "Elite security services across Edinburgh with specialized historic site and festival security.",
        coverage: "Edinburgh City & Royal Boroughs",
        services: [
          "Historic Site Security",
          "Festival Security",
          "Government Buildings",
          "Tourism Protection",
        ],
        image: "/assets2/Location-05.jpg",
        icon: <FaLandmark className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 260, officers: 90, coverage: "24/7" },
        specialties: [
          "Historic Site Security",
          "Festival Security",
          "Government Buildings",
          "Tourism Protection",
        ],
      },
      {
        id: "glasgow",
        name: "Glasgow",
        fullName: "Glasgow Security Division",
        description:
          "Comprehensive security services across Glasgow with specialized industrial and entertainment security.",
        coverage: "Glasgow Metropolitan Area",
        services: [
          "Industrial Security",
          "Entertainment Venues",
          "Corporate Security",
          "Transport Hubs",
        ],
        image: "/assets2/Location-04.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 320, officers: 110, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Entertainment Venues",
          "Corporate Security",
          "Transport Hubs",
        ],
      },
      {
        id: "liverpool",
        name: "Liverpool",
        fullName: "Liverpool Security Division",
        description:
          "Professional security services across Liverpool with specialized port and music venue security.",
        coverage: "Liverpool City & Merseyside",
        services: [
          "Port Security",
          "Music Venues",
          "Corporate Security",
          "Tourism Protection",
        ],
        image: "/assets2/Location-06.jpg",
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 290, officers: 100, coverage: "24/7" },
        specialties: [
          "Port Security",
          "Music Venues",
          "Corporate Security",
          "Tourism Protection",
        ],
      },
      {
        id: "london",
        name: "London",
        fullName: "London Security Division",
        description:
          "Elite security services across all London boroughs with specialized urban security expertise and rapid response.",
        coverage: "Greater London",
        services: [
          "Corporate Security",
          "Retail Protection",
          "Event Security",
          "VIP Protection",
        ],
        image: "/assets2/Location-07.jpg",
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 1200, officers: 350, coverage: "24/7" },
        specialties: [
          "Corporate Security",
          "Retail Protection",
          "Event Security",
          "VIP Protection",
        ],
      },
      {
        id: "manchester",
        name: "Manchester",
        fullName: "Manchester Security Division",
        description:
          "Comprehensive security services across Manchester with specialized sports and media security.",
        coverage: "Manchester Metropolitan Area",
        services: [
          "Sports Venue Security",
          "Media Events",
          "Corporate Security",
          "Transport Hubs",
        ],
        image: "/assets2/Location-09.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 380, officers: 130, coverage: "24/7" },
        specialties: [
          "Sports Venue Security",
          "Media Events",
          "Corporate Security",
          "Transport Hubs",
        ],
      },
      {
        id: "newcastle",
        name: "Newcastle",
        fullName: "Newcastle Security Division",
        description:
          "Professional security services across Newcastle with specialized port and university security.",
        coverage: "Newcastle & Tyne and Wear",
        services: [
          "Port Security",
          "University Campuses",
          "Corporate Security",
          "Nightlife Security",
        ],
        image: "/assets2/Location-04.jpg",
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 240, officers: 85, coverage: "24/7" },
        specialties: [
          "Port Security",
          "University Campuses",
          "Corporate Security",
          "Nightlife Security",
        ],
      },
      {
        id: "sheffield",
        name: "Sheffield",
        fullName: "Sheffield Security Division",
        description:
          "Elite security services across Sheffield with specialized steel industry and residential security.",
        coverage: "Sheffield City & South Yorkshire",
        services: [
          "Industrial Security",
          "Residential Security",
          "Corporate Security",
          "Event Security",
        ],
        image: "/assets2/Location-06.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 270, officers: 95, coverage: "24/7" },
        specialties: [
          "Industrial Security",
          "Residential Security",
          "Corporate Security",
          "Event Security",
        ],
      },
      {
        id: "york",
        name: "York",
        fullName: "York Security Division",
        description:
          "Professional security services across York with specialized historic and tourism security.",
        coverage: "York City & Surrounds",
        services: [
          "Historic Site Security",
          "Tourism Protection",
          "Retail Security",
          "Event Security",
        ],
        image: "/assets2/Location-09.jpg",
        icon: <FaLandmark className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 180, officers: 65, coverage: "24/7" },
        specialties: [
          "Historic Site Security",
          "Tourism Protection",
          "Retail Security",
          "Event Security",
        ],
      },
    ];

    // Simulate loading
    setTimeout(() => {
      setCities(mockCitiesData);
      setIsLoading(false);
    }, 800);
  }, []);

  const filteredCities = cities.filter(
    (city) =>
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.services.some((service) =>
        service.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#ED1C2A] mx-auto mb-4"></div>
          <p className="text-gray-800 text-xl">Loading Cities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 text-gray-800">
      <CityHero />

      {/* Search and Filter Section */}
      <div className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search cities or services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-full py-4 px-6 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ED1C2A] focus:border-transparent shadow-md"
              />
              <FaMapMarkerAlt className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <CityStats />

      {/* Cities Grid */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-[#ED1C2A]">City</span> Coverage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional security services across 12 major UK cities, with
              specialized teams for each location
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredCities.map((city, index) => (
              <CityCard key={city.id} city={city} />
            ))}
          </motion.div>

          {filteredCities.length === 0 && (
            <div className="text-center py-12">
              <FaMapMarkerAlt className="text-5xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-500 mb-2">
                No cities found
              </h3>
              <p className="text-gray-500">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section
      <div className="py-20 bg-gradient-to-r from-[#ED1C2A] to-red-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Security Coverage in Your City?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our SIA-licensed security professionals are ready to protect your assets wherever you are in the UK.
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
