import { Stack } from "@mui/material";
import HeroSection from "@src/components/Global/HeroSection/HeroSection";

import BudgetWeddingMainHeading from "../BudgetWeddingMainSection/BudgetWeddingMainHeading";

function BudgetWeddingHero() {
  return (
    <HeroSection
      title="Affordable Elegance for Your Big Day"
      titleHighlight="Your Big Day"
      subTitle="Discover wedding vendors that match your budget and style effortlessly."
    >
      <Stack spacing={4} alignItems="center">
        <BudgetWeddingMainHeading />
      </Stack>
    </HeroSection>
  );
}

export default BudgetWeddingHero;
