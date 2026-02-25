"use client";
import CanineSecurityHero from "../../../components/services-components/event-service-components/EventSecurityHero";
import Accreditation from "../../../components/common-components/Accreditation";
import CanineSecurityDetailSection from "../../../components/services-components/event-service-components/EventSecurityDetailSection";
import WhyUs from "../../../components/services-components/event-service-components/WhyUS";
import HowWeWork from "../../../components/services-components/event-service-components/HowWeWork";
import SectorsWeCover from "../../../components/common-components/Sectors";
import CanineSecurityFAQ from "../../../components/services-components/event-service-components/EventSecurityFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";

export default function EventSecurityPage() {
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
