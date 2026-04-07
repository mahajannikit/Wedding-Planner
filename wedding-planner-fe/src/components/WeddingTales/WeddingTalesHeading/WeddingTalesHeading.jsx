import { Box, Container, Stack, useMediaQuery } from "@mui/material";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import { useMemo } from "react";

const content = {
  allWeddingTales: {
    title: "Wedding Tales from Around the World",
    description:
      "Explore a collection of heartfelt wedding stories from diverse backgrounds and locations. Each tale offers a unique glimpse into the celebrations that unite love and tradition.",
  },
  filterWiseTales: {
    title: "Wedding Tales Tailored to Your Interests",
    description:
      "Discover wedding stories filtered by your preferences—whether it's the charm of a specific city, the allure of a unique theme, or the rich traditions of different cultures. Find tales that match exactly what you're looking for.",
  },
};

function WeddingTalesHeading({ filterApplied }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  const title = useMemo(() => {
    if (filterApplied) {
      return content.filterWiseTales.title;
    }
    return content.allWeddingTales.title;
  }, [filterApplied]);

  const description = useMemo(() => {
    if (filterApplied) {
      return content.filterWiseTales.description;
    }
    return content.allWeddingTales.description;
  }, [filterApplied]);

  const highlightsText = useMemo(() => {
    const temp = [];
    if (filterApplied) {
      temp.push({
        text: "Tailored to Your Interests",
        props: {
          as: "span",
          variant: "h2",
        },
      });

      return temp;
    }

    return [
      {
        text: "Around the World",
        props: {
          as: "span",
          variant: "h2",
        },
      },
    ];
  }, [filterApplied]);

  return (
    <SectionWrapper component="section">
      <Container>
        <Box mb={1}>
          <Stack direction="row" alignItems="center" spacing={2} css={globalStyles.headingWrapper}>
            <StyledText
              variant="h2"
              title={title}
              textTransform="capitalize"
              highlights={highlightsText}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <ReadMore opacity="0.5" maxCharacterCount={200}>
            {description}
          </ReadMore>
        </Box>
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTalesHeading;
