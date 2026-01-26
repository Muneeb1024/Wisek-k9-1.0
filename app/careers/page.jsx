"use client";

import CareerHero from "../../components/career-components/CareerHero";
import CareerIntroSection from "../../components/career-components/CareerIntroSection";
import JobListingsSection from "../../components/career-components/JobListingsSection";
import CareerBenefitsSection from "../../components/career-components/CareerBenefitsSection";
// import ApplicationProcessSection from "../../components/career-components/ApplicationProcessSection";
// import CompanyOfficesSection from "../../components/career-components/CompanyOfficesSection";
import CareerContactSection from "../../components/career-components/CareerContactSection";
import Testimonials from "../../components/common-components/Testimonials";
import PremiumAboutCTALight from "../../components/common-components/AboutCTALight";

export default function CareersPage() {
  return (
    <>
      <main className="overflow-hidden">
        <CareerHero />
        <JobListingsSection />
        <CareerIntroSection />
        <CareerBenefitsSection />
        {/* <ApplicationProcessSection /> */}
        {/* <CompanyOfficesSection /> */}
        <CareerContactSection />
        <Testimonials />
        <PremiumAboutCTALight />
      </main>
    </>
  );
}