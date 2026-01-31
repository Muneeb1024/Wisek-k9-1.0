import MainServicesNew from "../components/common-components/Service";
import PremiumServicesSection from "../components/home-components/PremiumServicesSolution";
import PremiumExcellence from "../components/home-components/PremiumExcellence";
import PremiumAgencyBenefits from "../components/home-components/Excellence";
import PremiumWhyChooseUsLight from "../components/common-components/PremiumWhyChooseUsLight";
import PremiumCities from "../components/home-components/PremiumCities";
import PremiumHero from "../components/home-components/PremiumHero";
import PremiumAboutCTALight from "../components/common-components/AboutCTALight";
import AccreditationSlider from "../components/home-components/Accreditation";
import Testimonials from "../components/common-components/Testimonials";
import FeaturedBlogs from "../components/home-components/FeauturedBlogs";
import SectorsWeCover from "../components/home-components/SectorsWeCover";
import GlimpseOfInstagram from "../components/home-components/GlimpseOfInstagram";
import FaqSection from "../components/home-components/FAQSECTION";
import Map from "../components/common-components/MapAndContact";
export default function Home() {
  return (
    <>
      <PremiumHero />
      <AccreditationSlider />
      <PremiumAgencyBenefits />
      <MainServicesNew />
      <PremiumServicesSection />
      <PremiumExcellence />
      <SectorsWeCover />
      {/* <PremiumWhyChooseUsLight /> */}
      <PremiumCities />
      <FeaturedBlogs />
      {/* <GlimpseOfInstagram/> */}
      <Testimonials />
      <FaqSection />
      {/* <PremiumAboutCTALight /> */}
      <Map />
    </>
  );
}
