"use client";
import CanineSecurityHero from "../../../components/services-components/canine-service-components/CanineSecurityHero";
import Accreditation from "../../../components/common-components/Accreditation";
import CanineSecurityDetailSection from "../../../components/services-components/canine-service-components/CanineSecurityDetailSection";
import WhyUs from "../../../components/services-components/canine-service-components/WhyUS";
import HowWeWork from "../../../components/services-components/canine-service-components/HowWeWork";
import SectorsWeCover from "../../../components/common-components/SectorsWeCover";
import CanineSecurityFAQ from "../../../components/services-components/canine-service-components/CanineSecurityFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";

export default function CanineSecurityPage() {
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
