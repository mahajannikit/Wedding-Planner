import { generateRandomKey } from "@src/utils/generate.utils";
import { Container, Divider } from "@mui/material";
import AboutUsContent from "./AboutUsContent";
import AboutUsHeroSection from "./AboutUsHeroSection";

const content = [
  {
    title: "About Us",
    highlights: "Us",
    description:
      "Welcome to 7 VOWS WED, your trusted partner in creating extraordinary weddings that capture the essence of your love story. With a passion for perfection and a commitment to excellence, we're here to turn your wedding dreams into a reality.",
  },
  {
    title: "Our Mission",
    highlights: "Mission",
    description:
      "Our mission at 7 VOWS WED is simple: to make wedding planning stress-free and enjoyable for every couple. Whether you're envisioning a grand celebration or an intimate gathering, we're here to make sure every detail is taken care of, allowing you to focus on what truly matters – celebrating your love.",
  },
  {
    title: "Our Team",
    highlights: "Team",
    description:
      "Behind every successful wedding is a dedicated team of professionals, and at 7 VOWS WED, we're proud to have some of the best in the industry. From our experienced wedding planners to our talented designers and coordinators, each member of our team brings their unique expertiseand passion to every project, ensuring that no detail is overlooked and no opportunity is missed.",
  },
  {
    title: "Let's Get Started",
    highlights: "Get Started",
    description:
      "Ready to begin planning the wedding of your dreams? We're here to help! Contact us today to schedule a consultation and take the first step towards creating the perfect celebration of your love. We can't wait to be a part of your special day!",
    haveCta: true,
  },
];

function AboutUsContainer() {
  return (
    <>
      <AboutUsHeroSection />
      {content.map((item) => (
        <AboutUsContent key={generateRandomKey()} {...item} />
      ))}
      <Container>
        <Divider />
      </Container>
    </>
  );
}

export default AboutUsContainer;
