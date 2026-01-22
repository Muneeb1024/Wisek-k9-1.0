'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaMapMarkerAlt, FaChevronRight, FaGlobeEurope, FaLandmark, FaBuilding, FaMountain, FaCity, FaClock, FaUsers, FaHome } from 'react-icons/fa';
import RegionCard from '../../components/region-components/RegionCard';
import RegionStats from '../../components/region-components/RegionStats';
import RegionHero from '../../components/region-components/RegionHero';
import AboutCTALight from '../../components/common-components/AboutCTALight';
import Testimonials from '../../components/common-components/Testimonials';

export default function RegionsPage() {
  const [regions, setRegions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Region data - fetched from https://wisek9.co.uk/regions-we-cover
  useEffect(() => {
    const mockRegionsData = [
      {
        id: 'london',
        name: 'London',
        fullName: 'Greater London Area',
        description: 'Elite security services across all London boroughs with specialized urban security expertise and rapid response.',
        coverage: 'Greater London',
        services: ['Corporate Security', 'Retail Protection', 'Event Security', 'VIP Protection'],
        image: '/assets2/Location-07.jpg',
        icon: <FaCity className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 1200, officers: 350, coverage: '24/7' },
        coordinates: '51.5074° N, 0.1278° W',
        area: '1,572 km²',
        specialties: ['Urban Security', 'High-Rise Protection', 'Transportation Hubs']
      },
      {
        id: 'scotland',
        name: 'Scotland',
        fullName: 'Scotland Security Division',
        description: 'Comprehensive security services across Scotland including Edinburgh, Glasgow, Aberdeen, and the Highlands.',
        coverage: 'Nationwide Scotland',
        services: ['Industrial Security', 'Rural Protection', 'Offshore Security', 'Heritage Sites'],
        image: '/assets2/Location-05.jpg',
        icon: <FaMountain className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 850, officers: 280, coverage: 'Year-round' },
        coordinates: '56.4907° N, 4.2026° W',
        area: '77,933 km²',
        specialties: ['Offshore Security', 'Rural Protection', 'Heritage Sites']
      },
      {
        id: 'east-england',
        name: 'East England',
        fullName: 'East of England Security',
        description: 'Comprehensive security services across Norfolk, Suffolk, Essex, Cambridgeshire, Hertfordshire, and Bedfordshire.',
        coverage: 'East Anglia & Surrounding',
        services: ['Agricultural Security', 'Coastal Protection', 'University Campuses', 'Distribution Centers'],
        image: '/assets2/Location-01.jpg',
        icon: <FaGlobeEurope className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 650, officers: 190, coverage: '24/7' },
        coordinates: '52.3555° N, 0.1588° E',
        area: '19,120 km²',
        specialties: ['Agricultural Security', 'Coastal Protection', 'Academic Security']
      },
      {
        id: 'wales',
        name: 'Wales',
        fullName: 'Wales Security Division',
        description: 'Complete security coverage across Wales including Cardiff, Swansea, Newport, and rural Welsh communities.',
        coverage: 'Nationwide Wales',
        services: ['Mining Security', 'Tourism Protection', 'Energy Infrastructure', 'Historic Sites'],
        image: '/assets2/Location-08.jpg',
        icon: <FaLandmark className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 420, officers: 140, coverage: '24/7' },
        coordinates: '52.1307° N, 3.7837° W',
        area: '20,779 km²',
        specialties: ['Mining Security', 'Tourism Protection', 'Historic Sites']
      },
      {
        id: 'west-midland',
        name: 'West Midlands',
        fullName: 'West Midlands Security',
        description: 'Expert security services for Birmingham, Coventry, Wolverhampton, Staffordshire, and Warwickshire.',
        coverage: 'Central England',
        services: ['Manufacturing Security', 'Urban Protection', 'Transport Hubs', 'Shopping Centers'],
        image: '/assets2/Location-09.jpg',
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 780, officers: 240, coverage: '24/7' },
        coordinates: '52.4862° N, 1.8904° W',
        area: '9,268 km²',
        specialties: ['Manufacturing Security', 'Urban Protection', 'Transport Hubs']
      },
      {
        id: 'east-midland',
        name: 'East Midlands',
        fullName: 'East Midlands Security',
        description: 'Professional security solutions for Nottinghamshire, Leicestershire, Lincolnshire, Northamptonshire, and Derbyshire.',
        coverage: 'Central England',
        services: ['Logistics Security', 'Educational Institutions', 'Healthcare Facilities', 'Retail Parks'],
        image: '/assets2/Location-04.jpg',
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 560, officers: 180, coverage: '24/7' },
        coordinates: '52.8971° N, 0.9126° W',
        area: '12,240 km²',
        specialties: ['Logistics Security', 'Educational Security', 'Healthcare Security']
      },
      {
        id: 'north-east',
        name: 'North East',
        fullName: 'North East England Security',
        description: 'Reliable security coverage for Northumberland, Tyne and Wear, County Durham, and Teesside areas.',
        coverage: 'North East England',
        services: ['Port Security', 'Industrial Sites', 'Renewable Energy', 'Coastal Protection'],
        image: '/assets2/Location-04.jpg',
        icon: <FaShieldAlt className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 480, officers: 160, coverage: '24/7' },
        coordinates: '54.9783° N, 1.6177° W',
        area: '8,586 km²',
        specialties: ['Port Security', 'Industrial Sites', 'Renewable Energy']
      },
      {
        id: 'south-east',
        name: 'South East',
        fullName: 'South East England Security',
        description: 'Premium security services for Kent, Surrey, Sussex, Hampshire, Berkshire, Buckinghamshire, and Oxfordshire.',
        coverage: 'South East England',
        services: ['High-Value Properties', 'Airports', 'Financial Districts', 'Luxury Estates'],
        image: '/assets2/Location-06.jpg',
        icon: <FaBuilding className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 920, officers: 290, coverage: '24/7' },
        coordinates: '51.2567° N, 0.4646° W',
        area: '19,065 km²',
        specialties: ['High-Value Properties', 'Airports', 'Financial Districts']
      },
      {
        id: 'south-west',
        name: 'South West',
        fullName: 'South West England Security',
        description: 'Trusted security solutions for Cornwall, Devon, Somerset, Dorset, Wiltshire, and Gloucestershire.',
        coverage: 'South West England',
        services: ['Tourism Security', 'Coastal Protection', 'Agricultural Sites', 'Ports & Harbors'],
        image: '/assets2/Location-07.jpg',
        icon: <FaMapMarkerAlt className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 680, officers: 210, coverage: '24/7' },
        coordinates: '50.7156° N, 3.5308° W',
        area: '23,837 km²',
        specialties: ['Tourism Security', 'Coastal Protection', 'Ports & Harbors']
      },
      {
        id: 'yorkshire',
        name: 'Yorkshire & Humber',
        fullName: 'Yorkshire & Humber Security',
        description: 'Comprehensive security services covering Yorkshire, including Leeds, Sheffield, Bradford, Hull, and the Humber region.',
        coverage: 'Yorkshire & Humber',
        services: ['Steel Industry Security', 'Ports & Shipping', 'Historic Buildings', 'Major Events'],
        image: '/assets2/Location-09.jpg',
        icon: <FaLandmark className="text-4xl text-[#ED1C2A]" />,
        stats: { sites: 720, officers: 230, coverage: '24/7' },
        coordinates: '53.9926° N, 1.5337° W',
        area: '15,400 km²',
        specialties: ['Steel Industry Security', 'Ports & Shipping', 'Historic Buildings']
      }
    ];

    // Simulate loading
    setTimeout(() => {
      setRegions(mockRegionsData);
      setIsLoading(false);
    }, 800);
  }, []);

  const filteredRegions = regions.filter(region =>
    region.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    region.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    region.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#ED1C2A] mx-auto mb-4"></div>
          <p className="text-gray-800 text-xl">Loading Regions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 text-gray-800">
      <RegionHero />

      {/* Search and Filter Section */}
      <div className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search regions or services..."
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
      <RegionStats />

      {/* Regions Grid */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our <span className="text-[#ED1C2A]">Coverage</span> Areas</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional security services across 10 regions of the UK, with specialized teams for each area
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredRegions.map((region, index) => (
              <RegionCard key={region.id} region={region} />
            ))}
          </motion.div>

          {filteredRegions.length === 0 && (
            <div className="text-center py-12">
              <FaMapMarkerAlt className="text-5xl text-gray-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-400 mb-2">No regions found</h3>
              <p className="text-gray-500">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>

     <Testimonials/>
      <AboutCTALight/>
    </div>
  );
}