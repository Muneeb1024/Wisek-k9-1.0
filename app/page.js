import MainServicesNew from "../components/common-components/Service";
import PremiumServicesSection from "../components/home-components/PremiumServicesSolution";
import PremiumExcellence from "../components/home-components/PremiumExcellence";
import PremiumAgencyBenefits from "../components/home-components/Excellence";
import PremiumWhyChooseUsLight from "../components/common-components/PremiumWhyChooseUsLight";
import PremiumCities from "../components/home-components/PremiumCities";
import PremiumHero from "../components/home-components/PremiumHero";
import PremiumAboutCTALight from "../components/common-components/AboutCTALight";
import AccreditationSlider from "../components/home-components/AccreditationSlider";
import Testimonials from "../components/common-components/Testimonials";
import FeaturedBlogs from "../components/home-components/FeauturedBlogs";

export default function Home() {
  return (
    <>
      <PremiumHero />
      <MainServicesNew />
      <PremiumAgencyBenefits />
      <PremiumServicesSection />
      <PremiumExcellence />
      <PremiumWhyChooseUsLight />
      <AccreditationSlider/>
      <PremiumCities />
      <FeaturedBlogs/>
      <Testimonials/>
      <PremiumAboutCTALight />
    </>
  );
}
