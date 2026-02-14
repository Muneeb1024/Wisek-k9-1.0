'use client';

import React, { useState, useEffect, useRef } from 'react';
import { IoArrowForward } from 'react-icons/io5';
import gsap from 'gsap';

const MissionSection = () => {
  const [activeTab, setActiveTab] = useState('mission');
  const contentRef = useRef(null);

  const tabData = {
    commitment: {
      title: 'Our Commitment',
      content: (
        <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed">
         Wise-K9 is committed to delivering security services that meet recognised industry standards for professionalism, safety, and compliance. Our focus remains on controlled service delivery, responsible deployment, and maintaining trust through consistent operational performance.

        </p>
      ),
    },
    policies: {
      title: 'Policies',
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-white text-base md:text-lg lg:text-xl">
            <li className="border-b border-white/30 pb-3">Corporative & Social Responsibility</li>
            <li className="border-b border-white/30 pb-3">Environmental Policy</li>
            <li className="border-b border-white/30 pb-3">Equality Opportunities Diversity Policy</li>
            <li className="border-b border-white/30 pb-3">Health and Safety General Policy</li>
          </ul>
        </div>
      ),
    },
    vision: {
      title: 'Vision',
      content: (
        <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed">
          We think ahead of the immediate threat, working towards security that is smooth, smart, and preventative. Through ongoing training, improving our methods, and careful use of technology, Wise-K9 isn't just keeping pace with security; we're helping shape its future. We aim to create environments where businesses and communities feel consistently secure.

        </p>
      ),
    },
    mission: {
      title: 'Our Mission',
      content: (
        <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed">
          Wise-K9’s core mission is to deliver reliable, high-performance manned guarding and canine security services, enabling businesses to maintain secure, compliant, and disruption-free construction sites and events across the UK.
Leveraging SIA-licensed guards and specialized K9 units, Wise-K9 creates protected environments where projects advance seamlessly and events proceed without incident, supported by proactive patrols, access controls, fencing, alarms, and 24/7 control room oversight.

        </p>
      ),
    },
  };

  useEffect(() => {
    if (contentRef.current) {
      // Animate content change
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          x: 50,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
        }
      );
    }
  }, [activeTab]);

  const handleTabClick = (tab) => {
    if (tab !== activeTab && contentRef.current) {
      // Slide out animation
      gsap.to(contentRef.current, {
        opacity: 0,
        x: -50,
        duration: 0.3,
        ease: 'power3.in',
        onComplete: () => {
          setActiveTab(tab);
        },
      });
    }
  };

  return (
    <section
      className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden"
      aria-label="Our Commitment Section"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
         <div
           className="w-full h-full bg-cover bg-center"
           style={{ backgroundImage: "url('/common/customSecurity.jpg')" }}
         />
         <div className="absolute inset-0 bg-gradient-to-br from-[#ED1D2B]/80 via-black/70 to-[#ED1D2B]/80"></div>       
      </div>

      {/* Static Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#ED1D2B]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

      {/* Main content container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Tabs */}
          <div className="flex flex-col gap-4">
            {/* Our Commitment Tab */}
            <button
              onClick={() => handleTabClick('commitment')}
              className={`group flex items-center justify-between px-6 py-4 md:px-8 md:py-5 rounded-xl text-base md:text-lg lg:text-xl font-bold transition-all duration-300 ${
                activeTab === 'commitment'
                  ? 'bg-[#ED1C2A] text-white shadow-lg hover:shadow-xl scale-[1.02]'
                  : 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.02] border border-white/20'
              }`}
              aria-selected={activeTab === 'commitment'}
              role="tab"
            >
              <span>Our Commitment</span>
              {activeTab === 'commitment' && (
                <IoArrowForward className="text-xl md:text-2xl ml-2 animate-pulse" />
              )}
            </button>

            {/* Policies Tab */}
            <button
              onClick={() => handleTabClick('policies')}
              className={`group flex items-center justify-between px-6 py-4 md:px-8 md:py-5 rounded-xl text-base md:text-lg lg:text-xl font-bold transition-all duration-300 ${
                activeTab === 'policies'
                  ? 'bg-[#ED1C2A] text-white shadow-lg hover:shadow-xl scale-[1.02]'
                  : 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.02] border border-white/20'
              }`}
              aria-selected={activeTab === 'policies'}
              role="tab"
            >
              <span>Policies</span>
              {activeTab === 'policies' && (
                <IoArrowForward className="text-xl md:text-2xl ml-2 animate-pulse" />
              )}
            </button>

            {/* Vision Tab */}
            <button
              onClick={() => handleTabClick('vision')}
              className={`group flex items-center justify-between px-6 py-4 md:px-8 md:py-5 rounded-xl text-base md:text-lg lg:text-xl font-bold transition-all duration-300 ${
                activeTab === 'vision'
                  ? 'bg-[#ED1C2A] text-white shadow-lg hover:shadow-xl scale-[1.02]'
                  : 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.02] border border-white/20'
              }`}
              aria-selected={activeTab === 'vision'}
              role="tab"
            >
              <span>Vision</span>
              {activeTab === 'vision' && (
                <IoArrowForward className="text-xl md:text-2xl ml-2 animate-pulse" />
              )}
            </button>

            {/* Mission Tab */}
            <button
              onClick={() => handleTabClick('mission')}
              className={`group flex items-center justify-between px-6 py-4 md:px-8 md:py-5 rounded-xl text-base md:text-lg lg:text-xl font-bold transition-all duration-300 ${
                activeTab === 'mission'
                  ? 'bg-[#ED1C2A] text-white shadow-lg hover:shadow-xl scale-[1.02]'
                  : 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.02] border border-white/20'
              }`}
              aria-selected={activeTab === 'mission'}
              role="tab"
            >
              <span>Mission</span>
              {activeTab === 'mission' && (
                <IoArrowForward className="text-xl md:text-2xl ml-2 animate-pulse" />
              )}
            </button>
          </div>

          {/* Right side container with background image */}
          <div className="relative overflow-hidden rounded-2xl min-h-[300px] md:min-h-[400px]">
            {/* Content stays on top - no card styling */}
            <div
              className="p-6 md:p-8 lg:p-12 min-h-[300px] md:min-h-[400px] flex flex-col justify-center relative z-10"
              role="tabpanel"
              aria-labelledby={`${activeTab}-tab`}
            >
              <div ref={contentRef}>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
                  {tabData[activeTab].title}
                </h2>
                <div className="text-white">{tabData[activeTab].content}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;