import PremiumHero from "../components/home-components/Hero";
import Accreditation from "../components/home-components/Accreditation";
import Excellence from "../components/home-components/Excellence";
import PremiumServicesSection from "../components/home-components/PremiumServicesSolution";
import WhyChoose from "../components/home-components/WhyChoose";
import SectorsWeCover from "../components/home-components/SectorsWeCover";
import PremiumCities from "../components/home-components/PremiumCities";
import ClientSuccess from "../components/home-components/ClientSuccess";
import FeaturedBlogs from "../components/home-components/FeauturedBlogs";
import FaqSection from "../components/home-components/FAQSECTION";
import Map from "../components/common-components/MapAndContact";
import MainServicesNew from "../components/common-components/Service";
import PremiumWhyChooseUsLight from "../components/common-components/PremiumWhyChooseUsLight";
import PremiumAboutCTALight from "../components/common-components/AboutCTALight";
import Testimonials from "../components/common-components/Testimonials";
import GlimpseOfInstagram from "../components/home-components/GlimpseOfInstagramscopy";
export default function Home() {
  return (
    <>
      <PremiumHero />
      <Accreditation />
      <Excellence />
      <PremiumServicesSection />
      <WhyChoose />
      <SectorsWeCover />
      <PremiumCities />
      <ClientSuccess />
      <FeaturedBlogs />
      {/* <GlimpseOfInstagram/> */}
      <FaqSection />
      <Map />
      {/* <PremiumWhyChooseUsLight /> */}
      {/* <Testimonials /> */}
      {/* <PremiumAboutCTALight /> */}
      {/* <MainServicesNew /> */}
    </>
  );
}
