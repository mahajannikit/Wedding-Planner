import { Container, Divider } from "@mui/material";
import CareerPageContent from "./CareerPageContent";
import CareerPageHeroSection from "./CareerPageHeroSection";

function CareerPageContainer() {
  return (
    <>
      <CareerPageHeroSection />
      <CareerPageContent />
      <Container>
        <Divider/>
      </Container>
    </>
  );
}

export default CareerPageContainer;