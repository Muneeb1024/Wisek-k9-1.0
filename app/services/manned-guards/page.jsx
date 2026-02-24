"use client";

import MannedGuardingHero from "../../../components/services-components/manned-guards/MannedGuardingHero";
import Accreditation from "../../../components/common-components/Accreditation";
import MannedGuardingDetailSection from "../../../components/services-components/manned-guards/MannedGuardingDetailSection";
import WhyUS from "../../../components/services-components/manned-guards/WhyUS";
import HowWeWork from "../../../components/services-components/manned-guards/HowWeWork";
import Sectors from "../../../components/common-components/Sectors";
// import MannedGuardingBenefits from "../../../components/services-components/manned-guards/MannedGuardingBenefits";
import MannedGuardingFAQ from "../../../components/services-components/manned-guards/MannedGuardingFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";


export default function MannedGuardingPage() {
  return (
    <>
      <MannedGuardingHero />
      <Accreditation/>
      <MannedGuardingDetailSection />
      <WhyUS/>
      <HowWeWork/>
      <Sectors/>
      {/* <MannedGuardingBenefits /> */}
      <MannedGuardingFAQ />
      <MapAndContact />
    </>
  );
}
