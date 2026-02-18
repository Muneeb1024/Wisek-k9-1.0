import ServiceHero from "../../components/services-components/ServiceHero";
import ServiceExcellence from "../../components/services-components/Service-Excellence";
import Accreditation from "../../components/common-components/Accreditation";
import AllServices from "../../components/services-components/AllServices";
import SectorsWeCover from "../../components/home-components/SectorsWeCover";
import WhyUsService from "../../components/services-components/WhyUsService";
import ServiceFAQ from "../../components/services-components/ServiceFAQ";
import MapAndContact from "../../components/common-components/MapAndContact"
export default function ServicesUs() {
  return (
    <>
      <ServiceHero />
      <Accreditation/>
      <ServiceExcellence/>
      <AllServices />
      <SectorsWeCover/>
      <WhyUsService/>
      <ServiceFAQ/>
      <MapAndContact/>
    </>
  );
}
