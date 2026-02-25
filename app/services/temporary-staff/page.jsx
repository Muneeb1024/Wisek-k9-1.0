"use client";
import CanineSecurityHero from "../../../components/services-components/temporarystaff-service-components/TemporaryStaffHero";
import Accreditation from "../../../components/common-components/Accreditation";
import CanineSecurityDetailSection from "../../../components/services-components/temporarystaff-service-components/TemporaryStaffDetailSection";
import WhyUs from "../../../components/services-components/temporarystaff-service-components/WhyUS";
import HowWeWork from "../../../components/services-components/temporarystaff-service-components/HowWeWork";
import SectorsWeCover from "../../../components/common-components/Sectors";
import CanineSecurityFAQ from "../../../components/services-components/temporarystaff-service-components/TemporaryStaffFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";

export default function TEMPORARYSecurityPage() {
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
