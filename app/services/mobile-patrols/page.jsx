"use client";

import MobilePatrolsHero from "../../../components/services-components/MobilePatrolsHero";
import MobilePatrolsDetailSection from "../../../components/services-components/MobilePatrolsDetailSection";
import MobilePatrolsBenefits from "../../../components/services-components/MobilePatrolsBenefits";
import MobilePatrolsFAQ from "../../../components/services-components/MobilePatrolsFAQ";
import Testimonials from "../../../components/extra-components/Testimonials";
import MapAndContact from "../../../components/common-components/MapAndContact";


export default function MobilePatrolsPage() {
  return (
    <>
      <MobilePatrolsHero />
      <MobilePatrolsDetailSection />
      {/* <MobilePatrolsBenefits /> */}
      <MobilePatrolsFAQ />
      <MapAndContact />
    </>
  );
}
