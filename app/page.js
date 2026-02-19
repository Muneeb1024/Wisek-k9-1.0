import PremiumHero from "../components/home-components/Hero";
import Accreditation from "../components/common-components/Accreditation";
import Excellence from "../components/home-components/Excellence";
import PremiumServicesSection from "../components/common-components/PremiumServicesSolution";
import WhyChoose from "../components/common-components/WhyChoose";
import SectorsWeCover from "../components/common-components/SectorsWeCover";
import PremiumCities from "../components/common-components/PremiumCities";
import ClientSuccess from "../components/common-components/ClientSuccess";
import FeaturedBlogs from "../components/home-components/FeauturedBlogs";
import FaqSection from "../components/home-components/FAQSECTION";
import Map from "../components/common-components/MapAndContact";
import GlimpseOfInstagram from "../components/common-components/GlimpseOfInstagram";

export default function Home() {
  return (
    <>
      <PremiumHero />
      <Accreditation />
      <Excellence />
      <PremiumServicesSection />
      <SectorsWeCover />
      <WhyChoose />
      <PremiumCities />
      {/* <ClientSuccess /> */}
      {/* <FeaturedBlogs /> */}
      <FaqSection />
      <GlimpseOfInstagram/>
      <Map />
    </>
  );
}
