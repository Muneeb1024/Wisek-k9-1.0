import Testimonials from "../../components/common-components/Testimonials";
import PremiumAboutCTALight from "../../components/common-components/AboutCTALight";
import ServiceHero from "../../components/services-components/ServiceHero";
import AllServices from "../../components/services-components/AllServices";

export default function ServicesUs() {
  return (
    <>
      <ServiceHero />
      <AllServices />
      <Testimonials />
      <PremiumAboutCTALight />
    </>
  );
}
