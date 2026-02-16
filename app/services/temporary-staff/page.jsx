"use client";

import TemporaryStaffHero from "../../../components/services-components/TemporaryStaffHero";
import TemporaryStaffDetailSection from "../../../components/services-components/TemporaryStaffDetailSection";
import TemporaryStaffBenefits from "../../../components/services-components/TemporaryStaffBenefits";
import TemporaryStaffFAQ from "../../../components/services-components/TemporaryStaffFAQ";
import MapAndContact from "../../../components/common-components/MapAndContact";


export default function TemporaryStaffPage() {
  return (
    <>
      <TemporaryStaffHero />
      <TemporaryStaffDetailSection />
      {/* <TemporaryStaffBenefits /> */}
      <TemporaryStaffFAQ />
      <MapAndContact />
    </>
  );
}
