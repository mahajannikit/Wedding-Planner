import { Box, Container, Grid, Stack, useMediaQuery } from "@mui/material";
import ReadMore from "@src/components/Global/Mui/ReadMore";
import StyledText from "@src/components/Global/Mui/StyledText";
import { globalStyles, SectionWrapper } from "@src/theme/Global.styles";
import React from "react";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import WeddingTalesGridCard from "../../WeddingTalesGrid/WeddingTalesGridCard";

function WeddingTalesSimilar({ similarTales }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  return (
    <SectionWrapper component="section">
      <Container>
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="flex-start"
            gap={isSDown ? 1 : 2}
            width="100%"
            css={globalStyles.headingWrapper}
            mb={1}
          >
            <StyledText
              variant="h2"
              title="More Tales of Love and Celebration"
              textTransform="capitalize"
              highlights={[
                {
                  text: "Love and Celebration",
                  props: {
                    as: "span",
                    variant: "h2",
                  },
                },
              ]}
              showArrow={isSDown}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />}
          </Stack>
          <ReadMore opacity="0.5" maxCharacterCount={200}>
            Discover more enchanting wedding stories that resonate with the one you loved. Each tale
            is filled with inspiration and the joy of couples who have embarked on their journey of
            a lifetime together. Explore these stories to see the variety of ways love is celebrated
            across cultures and settings.
          </ReadMore>
        </Box>
        <Grid container gap={3} mt={3}>
          {similarTales.map((tale) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={tale._id}>
              <WeddingTalesGridCard {...tale} />
            </Grid>
          ))}

          {(similarTales?.length === 0 || similarTales?.length === undefined) && (
            <StyledPara variant="h5" textAlign="center">
              Currently, there are no wedding tales available. We&apos;re always working on bringing
              you fresh and insightful content, so please check back soon!
            </StyledPara>
          )}
        </Grid>
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTalesSimilar;
