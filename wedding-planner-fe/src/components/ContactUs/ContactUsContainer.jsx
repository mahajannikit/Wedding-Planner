import { Container, Divider } from "@mui/material";
import ContactUsContent from "./ContactUsContent";
import ContactUsHeroSection from "./ContactUsHeroSection";

function ContactUsContainer() {
  return (
    <>
      <ContactUsHeroSection />
      <ContactUsContent />
      <Container>
        <Divider/>
      </Container>
    </>
  );
}

export default ContactUsContainer;
