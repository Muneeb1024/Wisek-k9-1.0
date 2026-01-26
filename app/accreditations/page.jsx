"use client";

import AccreditationHero from "../../components/accreditation-components/AccreditationHero";
import AccreditationsShowcaseSection from "../../components/accreditation-components/AccreditationsShowcaseSection";
import SIACertificationSection from "../../components/accreditation-components/SIACertificationSection";
import ISOCertificationsSection from "../../components/accreditation-components/ISOCertificationsSection";
import IndustryMembershipsSection from "../../components/accreditation-components/IndustryMembershipsSection";
import ComplianceSafetyCertificationsSection from "../../components/accreditation-components/ComplianceSafetyCertificationsSection";
import VerificationSection from "../../components/accreditation-components/VerificationSection";
import Testimonials from "../../components/common-components/Testimonials";
import PremiumAboutCTALight from "../../components/common-components/AboutCTALight";

export default function AccreditationsPage() {
  return (
    <>
      <main className="overflow-hidden">
        <AccreditationHero />
        <AccreditationsShowcaseSection />
        <SIACertificationSection />
        <ISOCertificationsSection />
        <IndustryMembershipsSection />
        <ComplianceSafetyCertificationsSection />
        <VerificationSection />
        <Testimonials />
        <PremiumAboutCTALight />
      </main>
    </>
  );
}