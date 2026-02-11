import ContactHero from "../../components/contact-components/ContactHero";
import Accreditation from "../../components/common-components/Accreditation";
import ContactFormSection from "../../components/contact-components/ContactForm";
import PremiumCities from "../../components/common-components/PremiumCities";
import MapAndContact from "../../components/common-components/MapAndContact";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <Accreditation/>
      <ContactFormSection />
      <PremiumCities/>
      <MapAndContact/>
    </>
  );
}
