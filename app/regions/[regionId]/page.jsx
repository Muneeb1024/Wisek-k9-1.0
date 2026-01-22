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
  FaBorderAll,
} from "react-icons/fa";
import Testimonials from "../../../components/common-components/Testimonials";
import AboutCTALight from "../../../components/common-components/AboutCTALight";

export default function RegionDetailPage() {
  const { regionId } = useParams();
  const [region, setRegion] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data based on the information gathered from the live website
  useEffect(() => {
    const regionsData = {
      london: {
        id: "london",
        name: "London",
        fullName: "Greater London Area",
        title: "LONDON DOESN'T WAIT, AND NEITHER SHOULD YOUR SECURITY",
        description:
          'Wise-K9 provides manned guarding services in London, emphasizing the need for trained security professionals in a fast-moving city like London. We focus on having "a real person on the ground" rather than just cameras or alarms, with security officers who actively watch over sites, control access, assist people, respond to emergencies, and prevent problems.',
        coverage: "All of London and Greater London",
        services: [
          {
            name: "Manned Guarding",
            description: "On-site security personnel for various locations",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description:
              "Security for construction zones (mentioned near Barking & Dagenham)",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across London",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Dog security services",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Temporary Staff Support",
            description: "Flexible staffing solutions",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Cleaning & Staffing",
            description: "Professional cleaning services",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 200, sites: 500, coverage: "24/7" },
        specialties: [
          "Corporate Security",
          "Retail Protection",
          "Event Security",
          "VIP Protection",
        ],
        locations: [
          "Barking & Dagenham",
          "Croydon",
          "South Bank",
          "West London",
          "Kensington",
          "Camden",
          "East London",
          "Southwark",
        ],
        certifications: ["SIA Licensed", "Properly Vetoed"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-07.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        testimonials: [
          {
            text: "No incidents at our East London warehouse since implementing security",
            author: "Warehouse Manager",
          },
          {
            text: "Guards are like having an extra team member",
            author: "Cafe Owner, Southwark",
          },
        ],
      },
      scotland: {
        id: "scotland",
        name: "Scotland",
        fullName: "Scotland Security Division",
        title: "SCOTLAND SECURITY SERVICES",
        description:
          "Wise-K9 provides extensive security services across Scotland, catering to diverse needs from urban centers to rural areas. We offer event security, manned guarding, and risk management with a focus on ensuring the safety of properties and events.",
        coverage:
          "Nationwide Scotland including Edinburgh, Glasgow, Aberdeen, and the Highlands",
        services: [
          {
            name: "Manned Guarding",
            description: "Professional security for businesses and properties",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description: "Security for events across Scotland",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Risk Management",
            description: "Comprehensive risk assessment and mitigation",
            icon: <FaMapMarkerAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description: "Building site security solutions",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Trained dogs and handlers for enhanced security",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across Scotland",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 150, sites: 300, coverage: "Year-round" },
        specialties: [
          "Offshore Security",
          "Rural Protection",
          "Heritage Sites",
          "Industrial Security",
        ],
        locations: [
          "Edinburgh",
          "Glasgow",
          "Aberdeen",
          "Highlands",
          "Lowlands",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-05.jpg",
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "east-england": {
        id: "east-england",
        name: "East England",
        fullName: "East of England Security",
        title: "EAST ENGLAND SECURITY SOLUTIONS",
        description:
          "Wise-K9 offers comprehensive security services tailored to meet the demands of local businesses and communities in East England. We provide manned guarding, mobile patrols, and event security with a focus on ensuring safety across this vibrant region.",
        coverage:
          "Norfolk, Suffolk, Essex, Cambridgeshire, Hertfordshire, and Bedfordshire",
        services: [
          {
            name: "Manned Guarding",
            description: "Customized security solutions",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Patrol services across the region",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description: "Security for events and gatherings",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description: "Site protection for construction projects",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Agricultural Security",
            description: "Protection for farms and agricultural sites",
            icon: <FaMapMarkerAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Coastal Protection",
            description: "Security for coastal areas and facilities",
            icon: <FaMapMarkerAlt className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 120, sites: 250, coverage: "24/7" },
        specialties: [
          "Agricultural Security",
          "Coastal Protection",
          "Academic Security",
          "Distribution Centers",
        ],
        locations: [
          "Norfolk",
          "Suffolk",
          "Essex",
          "Cambridgeshire",
          "Hertfordshire",
          "Bedfordshire",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-01.jpg",
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      wales: {
        id: "wales",
        name: "Wales",
        fullName: "Wales Security Division",
        title: "WALES SECURITY SERVICES",
        description:
          "We proudly provide security services throughout Wales, catering to specific needs of local businesses and communities. Our services include risk assessment, event management, and proactive security solutions with a focus on maintaining safety.",
        coverage:
          "Nationwide Wales including Cardiff, Swansea, Newport, and rural Welsh communities",
        services: [
          {
            name: "Risk Assessment",
            description: "Comprehensive security evaluations",
            icon: <FaMapMarkerAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Management",
            description: "Security for events and gatherings",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Proactive Security",
            description: "Preventive security measures",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mining Security",
            description: "Security for mining operations",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Tourism Protection",
            description: "Security for tourist attractions",
            icon: <FaBuilding className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Energy Infrastructure",
            description: "Protection for energy facilities",
            icon: <FaBuilding className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 100, sites: 180, coverage: "24/7" },
        specialties: [
          "Mining Security",
          "Tourism Protection",
          "Historic Sites",
          "Energy Infrastructure",
        ],
        locations: [
          "Cardiff",
          "Swansea",
          "Newport",
          "Snowdonia",
          "Pembrokeshire",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-08.jpg",
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "west-midland": {
        id: "west-midland",
        name: "West Midlands",
        fullName: "West Midlands Security",
        title: "WEST MIDLANDS SECURITY",
        description:
          "As a hub of commercial activity, West Midlands requires exceptional security solutions. We provide site protection, event management, and ensure client safety with professionalism, positivity, and safety in our operations across England.",
        coverage:
          "Birmingham, Coventry, Wolverhampton, Staffordshire, and Warwickshire",
        services: [
          {
            name: "Manned Guarding",
            description:
              "Efficiently recruited security guards with professional service",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description:
              "Building site security with operations across England",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description:
              "Specialized crowd management with polite and professional handling",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Professional dog handler services",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description:
              "Assessment and strategies for effective mobile security patrols",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Cleaning & Staffing",
            description: "Office cleaning services with reliable cleaners",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 140, sites: 320, coverage: "24/7" },
        specialties: [
          "Manufacturing Security",
          "Urban Protection",
          "Transport Hubs",
          "Shopping Centers",
        ],
        locations: [
          "Birmingham",
          "Coventry",
          "Wolverhampton",
          "Staffordshire",
          "Warwickshire",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-09.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "east-midland": {
        id: "east-midland",
        name: "East Midlands",
        fullName: "East Midlands Security",
        title: "EAST MIDLANDS SECURITY",
        description:
          "Known for its industrial and commercial activity, East Midlands receives our security services with a focus on site protection and crowd management. We provide security for residential areas to industrial sites with trained and SIA licensed personnel.",
        coverage:
          "Nottinghamshire, Leicestershire, Lincolnshire, Northamptonshire, and Derbyshire",
        services: [
          {
            name: "Manned Guarding",
            description:
              "Trained and SIA licensed security guards with modern technology",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description:
              "Dynamic crowd management for events like birthdays and weddings",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description:
              "Protection for vacant properties and buildings under construction",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description:
              "Visible deterrence and detection of suspicious activities",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Coverage of vast areas using marked vehicles",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Cleaning & Staffing",
            description: "Commercial cleaning services for business premises",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 110, sites: 240, coverage: "24/7" },
        specialties: [
          "Logistics Security",
          "Educational Institutions",
          "Healthcare Facilities",
          "Retail Parks",
        ],
        locations: [
          "Nottinghamshire",
          "Leicestershire",
          "Lincolnshire",
          "Northamptonshire",
          "Derbyshire",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-04.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "north-east": {
        id: "north-east",
        name: "North East",
        fullName: "North East England Security",
        title: "NORTH EAST SECURITY SERVICES",
        description:
          "We are committed to enhancing safety through tailored security solutions in the North East. Our services cover protection for residential areas to industrial sites with a team of 138 officers dedicated to providing professional guards ensuring a secure environment for clients across the region.",
        coverage:
          "Northumberland, Tyne and Wear, County Durham, and Teesside areas",
        services: [
          {
            name: "Construction Security",
            description: "Specialized building site security",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Manned Guarding",
            description: "Highly trained SIA licensed security guards",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description: "Security for events in the North East",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Dog handler services for enhanced security needs",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Security patrols with marked vehicles",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Temporary Security Fencing",
            description: "Proactive fencing solutions for construction sites",
            icon: <FaBorderAll className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 138, sites: 280, coverage: "24/7" },
        specialties: [
          "Port Security",
          "Industrial Sites",
          "Renewable Energy",
          "Coastal Protection",
        ],
        locations: [
          "Northumberland",
          "Tyne and Wear",
          "County Durham",
          "Teesside",
          "York",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-04.jpg",
        icon: <FaShieldAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "south-east": {
        id: "south-east",
        name: "South East",
        fullName: "South East England Security",
        title: "SOUTH EAST SECURITY SERVICES",
        description:
          "We provide a comprehensive range of security services to meet the needs of a diverse clientele in the South East. Our team of 160 officers works diligently to enhance building site security in the region with a focus on hard work and excellence.",
        coverage:
          "Kent, Surrey, Sussex, Hampshire, Berkshire, Buckinghamshire, and Oxfordshire",
        services: [
          {
            name: "Construction Security",
            description: "Building site security solutions",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Manned Guarding",
            description: "Security for businesses, industries and properties",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description: "Licensed guards for private parties and events",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Trained and expert dog handlers",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description:
              "Coverage for larger assets with continuous surveillance",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Office Cleaning",
            description: "Full range of office cleaning for corporate spaces",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 160, sites: 350, coverage: "24/7" },
        specialties: [
          "High-Value Properties",
          "Airports",
          "Financial Districts",
          "Luxury Estates",
        ],
        locations: [
          "Kent",
          "Surrey",
          "Sussex",
          "Hampshire",
          "Berkshire",
          "Buckinghamshire",
          "Oxfordshire",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-06.jpg",
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      "south-west": {
        id: "south-west",
        name: "South West",
        fullName: "South West England Security",
        title: "SOUTH WEST SECURITY SERVICES",
        description:
          "Our team in South West and South Wales consists of 140 officers who provide various security and support services tailored to the region's specific needs. We focus on client satisfaction with passionate and committed service, developing trustworthy relationships through effective security solutions.",
        coverage:
          "Cornwall, Devon, Somerset, Dorset, Wiltshire, and Gloucestershire",
        services: [
          {
            name: "Manned Guarding",
            description:
              "Focuses on client satisfaction with passionate service",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description: "Building site security and event security",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Event Security",
            description: "High-level security guard services for events",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Trained dogs and experienced handlers",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Regular and thorough security patrols",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Cleaning & Staffing",
            description: "Experienced and expert cleaners",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 140, sites: 290, coverage: "24/7" },
        specialties: [
          "Tourism Security",
          "Coastal Protection",
          "Ports & Harbors",
          "Agricultural Sites",
        ],
        locations: [
          "Cornwall",
          "Devon",
          "Somerset",
          "Dorset",
          "Wiltshire",
          "Gloucestershire",
          "Plymouth",
        ],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-07.jpg",
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
      yorkshire: {
        id: "yorkshire",
        name: "Yorkshire & Humber",
        fullName: "Yorkshire & Humber Security",
        title: "YORKSHIRE & HUMBER SECURITY",
        description:
          "We are committed to delivering tailored security services that cater to the needs of both businesses and individuals in Yorkshire & Humber. Our dedicated team of officers provides cost-effective and professional services while constantly innovating and providing training to our security guards in this area.",
        coverage:
          "Yorkshire including Leeds, Sheffield, Bradford, Hull, and the Humber region",
        services: [
          {
            name: "Manned Guarding",
            description:
              "Customizable event security and professional trained guards",
            icon: <FaShieldAlt className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Construction Security",
            description: "Building site security and asset protection",
            icon: <FaHardHat className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Canine Security",
            description: "Personalized dog handler services",
            icon: <FaDog className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Mobile Patrols",
            description: "Specialized mobile security patrols",
            icon: <FaCar className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Temporary Staff Support",
            description: "Flexible staffing solutions",
            icon: <FaUsers className="text-[#ED1C2A] text-xl" />,
          },
          {
            name: "Cleaning & Staffing",
            description: "Office cleaning services",
            icon: <FaBroom className="text-[#ED1C2A] text-xl" />,
          },
        ],
        stats: { officers: 130, sites: 270, coverage: "24/7" },
        specialties: [
          "Steel Industry Security",
          "Ports & Shipping",
          "Historic Buildings",
          "Major Events",
        ],
        locations: ["Leeds", "Sheffield", "Bradford", "Hull", "Humber", "York"],
        certifications: ["SIA Approved Contractor"],
        contact: { phone: "0330 043 4152", email: "info@wisek9.co.uk" },
        image: "/assets2/Location-09.jpg",
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        testimonials: [],
      },
    };

    const selectedRegion = regionsData[regionId];

    if (selectedRegion) {
      setRegion(selectedRegion);
    }

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  }, [regionId]);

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

  if (isLoading || !region) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#ED1C2A] mx-auto mb-4"></div>
          <p className="text-gray-800 text-xl">
            Loading {regionId?.replace("-", " ")}...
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
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
            style={{ backgroundImage: `url(${region.image})` }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white [text-shadow:0_0_4px_rgba(0,0,0,0.8)]">
              <span className="text-[#ED1C2A]">{region.name}</span> Security
              Services
            </h1>
            <p className="text-xl text-white mb-6 [text-shadow:0_0_3px_rgba(0,0,0,0.7)]">
              {region.title}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white">
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                <FaShieldAlt className="text-[#ED1C2A]" />
                <span>{region.stats.officers} Officers</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                <FaMapMarkerAlt className="text-[#ED1C2A]" />
                <span>{region.coverage}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                <FaClock className="text-[#ED1C2A]" />
                <span>{region.stats.coverage}</span>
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
                  About Our {region.name} Services
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {region.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-[#ED1C2A]">
                      Coverage Area
                    </h3>
                    <p className="text-gray-700">{region.coverage}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 text-[#ED1C2A]">
                      Key Locations
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {region.locations.slice(0, 4).map((location, idx) => (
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
                  Our Services in {region.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {region.services.map((service, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-[#ED1C2A]/50 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="mt-1">{service.icon}</div>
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
              {region.testimonials.length > 0 && (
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
                    {region.testimonials.map((testimonial, index) => (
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
                  Region Stats
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Security Officers</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {region.stats.officers}+
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Protected Sites</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {region.stats.sites}+
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Coverage</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {region.stats.coverage}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Specialties</span>
                    <span className="text-xl font-bold text-[#ED1C2A]">
                      {region.specialties.length}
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
                  {region.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <FaShieldAlt className="text-[#ED1C2A]" />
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
                    <FaShieldAlt className="text-[#ED1C2A]" />
                    <span className="text-gray-700">
                      Phone: {region.contact.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaShieldAlt className="text-[#ED1C2A]" />
                    <span className="text-gray-700">
                      Email: {region.contact.email}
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
      <Testimonials />
      <AboutCTALight />
    </div>
  );
}
