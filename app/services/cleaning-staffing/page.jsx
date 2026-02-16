"use client";

import CleaningStaffingHero from "../../../components/services-components/CleaningStaffingHero";
import CleaningStaffingDetailSection from "../../../components/services-components/CleaningStaffingDetailSection";
import CleaningStaffingBenefits from "../../../components/services-components/CleaningStaffingBenefits";
import CleaningStaffingFAQ from "../../../components/services-components/CleaningStaffingFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";


export default function CleaningStaffingPage() {
  return (
    <>
      <CleaningStaffingHero />
      <CleaningStaffingDetailSection />
      {/* <CleaningStaffingBenefits /> */}
      <CleaningStaffingFAQ />
      <MapAndContact/>
    </>
  );
}
