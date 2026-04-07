import { Stack } from "@mui/material";
import HeroSection from "@src/components/Global/HeroSection/HeroSection";
import StyledChip from "@src/components/Global/Mui/StyledChip";

function WeddingTalesHeroSection({ openFilterModal }) {
  return (
    <HeroSection
      title="Love Stories Unveiled"
      titleHighlight="Love Stories"
      subTitle="Experience the magic of each couple's love story, from enchanting proposals to breathtaking weddings. Get inspired by their unique paths to 'I do"
      caption="Narrow down the tales by selecting your preferred city, theme, or culture"
    >
      <Stack
        direction="row"
        flexWrap="wrap"
        gap={2}
        justifyContent="center"
        alignItems="center"
        pt={2}
      >
        <StyledChip label="City" onClickHandler={openFilterModal} />
        <StyledChip label="Wedding Theme" onClickHandler={openFilterModal} />
        <StyledChip label="Wedding Culture" onClickHandler={openFilterModal} />
      </Stack>
    </HeroSection>
  );
}

export default WeddingTalesHeroSection;
