"use client";
import CanineSecurityHero from "../../../components/services-components/mobile-service-components/MobilePatrolsHero";
import Accreditation from "../../../components/common-components/Accreditation";
import CanineSecurityDetailSection from "../../../components/services-components/mobile-service-components/MobilePatrolsDetailSection";
import WhyUs from "../../../components/services-components/mobile-service-components/WhyUS";
import HowWeWork from "../../../components/services-components/mobile-service-components/HowWeWork";
import SectorsWeCover from "../../../components/common-components/Sectors";
import CanineSecurityFAQ from "../../../components/services-components/mobile-service-components/MobilePatrolsFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";

export default function MOBILESecurityPage() {
  return (
    <>
      <CanineSecurityHero />
      <Accreditation />
      <CanineSecurityDetailSection />
      <WhyUs />
      <HowWeWork/>
      <SectorsWeCover/>
      <CanineSecurityFAQ />
      <MapAndContact />
    </>
  );
}
