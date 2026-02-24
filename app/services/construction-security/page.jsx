"use client";

import ConstructionSecurityHero from "../../../components/services-components/construction-service-component/ConstructionSecurityHero";
import ConstructionSecurityDetailSection from "../../../components/services-components/construction-service-component/ConstructionSecurityDetailSection";
// import ConstructionSecurityBenefits from "../../../components/services-components/construction-service-component/ConstructionSecurityBenefits";
import ConstructionSecurityFAQ from "../../../components/services-components/construction-service-component/ConstructionSecurityFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";
import Accreditation from "../../../components/common-components/Accreditation";
import WhyUS from "../../../components/services-components/construction-service-component/WhyUS";
import HowWeWork from "../../../components/services-components/canine-service-components/HowWeWork";
import Sectors from "../../../components/common-components/Sectors";

export default function ConstructionSecurityPage() {
  return (
    <>
      <ConstructionSecurityHero />
      <Accreditation/>
      <ConstructionSecurityDetailSection />
      <WhyUS/>
      <HowWeWork/>
      <Sectors/>
      {/* <ConstructionSecurityBenefits /> */}
      <ConstructionSecurityFAQ />
      <MapAndContact />
    </>
  );
}
