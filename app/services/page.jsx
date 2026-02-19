import ServiceHero from "../../components/services-components/main-service-components/ServiceHero";
import ServiceExcellence from "../../components/services-components/main-service-components/Service-Excellence";
import Accreditation from "../../components/common-components/Accreditation";
import AllServices from "../../components/services-components/main-service-components/AllServices";
import SectorsWeCover from "../../components/common-components/SectorsWeCover";
import WhyUsService from "../../components/services-components/main-service-components/WhyUsService";
import ServiceFAQ from "../../components/services-components/main-service-components/ServiceFAQ";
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
