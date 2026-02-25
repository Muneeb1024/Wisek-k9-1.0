"use client";
import CanineSecurityHero from "../../../components/services-components/cleaning-service-components/CleaningStaffingHero";
import Accreditation from "../../../components/common-components/Accreditation";
import CanineSecurityDetailSection from "../../../components/services-components/cleaning-service-components/CleaningStaffingDetailSection";
import WhyUs from "../../../components/services-components/cleaning-service-components/WhyUS";
import HowWeWork from "../../../components/services-components/cleaning-service-components/HowWeWork";
import SectorsWeCover from "../../../components/common-components/Sectors";
import CanineSecurityFAQ from "../../../components/services-components/cleaning-service-components/CleaningStaffingFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";

export default function CLEANINGSecurityPage() {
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
