"use client";

import Image from 'next/image';
import Link from 'next/link';

export default function AccreditationsDisplay() {
  // 9 Accreditation cards with actual data
  const accreditations = [
    {
      id: 1,
      image: "/accreditation/accreditation1.png",
      alt: "SIA Approved Contractor",
      link: "https://www.sia.homeoffice.gov.uk/",
    },
    {
      id: 2,
      image: "/accreditation/accreditation2.png",
      alt: "NASDU Accreditation",
      link: "https://nasdu.co.uk/",
    },
    {
      id: 3,
      image: "/accreditation/accreditation3.png",
      alt: "Disability Confident Committed",
      link: "https://disabilityconfident.campaign.gov.uk/",
    },
    {
      id: 4,
      image: "/accreditation/accreditation4.png",
      alt: "ICO Registration",
      link: "https://ico.org.uk/",
    },
    {
      id: 5,
      image: "/accreditation/accreditation5.png",
      alt: "British Assessment Bureau",
      link: "https://www.british-assessment.co.uk/",
    },
    {
      id: 6,
      image: "/accreditation/accreditation6.png",
      alt: "Constructionline Gold Member",
      link: "https://www.constructionline.co.uk/",
    },
    {
      id: 7,
      image: "/accreditation/accreditation7.png",
      alt: "ISO 9001:2015 Certified",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-9001-ASCB.pdf",
    },
    {
      id: 8,
      image: "/accreditation/accreditation8.png",
      alt: "ISO 14001:2015 Certified",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/06/WISE-K9-LTD-14001-ASCB.pdf",
    },
    {
      id: 9,
      image: "/accreditation/accreditation9.png",
      alt: "SafeContractor Approved",
      link: "https://wisek9.co.uk/wp-content/uploads/2025/08/SC_Certificate.pdf",
    }
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
     
        {/* Accreditations Grid - Responsive */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-4 md:gap-6 items-center justify-items-center">
            {accreditations.map((accreditation) => (
              <Link
                key={accreditation.id}
                href={accreditation.link}
                target={accreditation.link.startsWith('http') ? '_blank' : '_self'}
                rel={accreditation.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="group relative w-full aspect-square max-w-[120px] md:max-w-[140px]"
              >
                <div className={`
                  w-full h-full 
                  ${accreditation}
                  rounded-xl 
                  shadow-md 
                  hover:shadow-xl 
                  transition-all 
                  duration-300 
                  flex 
                  items-center 
                  justify-center 
                  p-4 
                  border 
                  border-gray-100
                  group-hover:scale-105
                  group-hover:border-red-200
                  transform
                `}>
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={accreditation.image}
                      alt={accreditation.alt}
                      fill
                      sizes="(max-width: 640px) 100px, (max-width: 1024px) 120px, 140px"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                      quality={90}
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Tooltip on Hover */}
                <div className="
                  absolute 
                  -bottom-12 
                  left-1/2 
                  transform 
                  -translate-x-1/2 
                  opacity-0 
                  group-hover:opacity-100 
                  transition-opacity 
                  duration-300 
                  pointer-events-none
                  z-10
                ">
                  <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                    {accreditation.alt}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      
      </div>
    </section>
  );
}