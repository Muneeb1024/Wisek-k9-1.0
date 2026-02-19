import NewAboutHero from "../../components/about-components/AboutHero";
import Accreditation from "../../components/common-components/Accreditation";
import WhoWeAre from "../../components/about-components/WhoWeAre";
import HowWeWork from "../../components/about-components/HowWeWork";
import PremiumServicesSolution from "../../components/common-components/PremiumServicesSolution";
import WhyChooseUs from "../../components/common-components/WhyChoose";
import ClientSuccess from "../../components/common-components/ClientSuccess";
import AboutFaqSection from "../../components/about-components/AboutFaqSection";
import MapAndContact from "../../components/common-components/MapAndContact";
import OurCommitment from "../../components/about-components/OurCommitment";
import SectorsWeCover from "../../components/common-components/SectorsWeCover";
import GlimpseOfInstagram from "../../components/common-components/GlimpseOfInstagram";
// import ContactForm from "../../components/Contactform";

export default function AboutPage() {
  return (
    <>
      <main className="overflow-hidden">
        <NewAboutHero />
        <Accreditation/>
        <WhoWeAre />
        <HowWeWork/>
        <WhyChooseUs />
        {/* <ClientSuccess/> */}
        <PremiumServicesSolution/>
        <OurCommitment/>
        <SectorsWeCover/>
        <AboutFaqSection/>
        <GlimpseOfInstagram/>
        <MapAndContact/>
        {/* <ContactForm/> */}
      </main>
    </>
  );
}
