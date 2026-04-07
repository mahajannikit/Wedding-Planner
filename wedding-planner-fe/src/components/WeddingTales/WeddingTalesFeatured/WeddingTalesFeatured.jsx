/* eslint-disable react/no-danger */
import moment from "moment";
import { Box, Container, Grid, Paper, Stack, useMediaQuery } from "@mui/material";
import { selectTrendingWeddingTales } from "@src/store/slices/siteGlobals";
import { globalStyles, ImageSrc, SectionWrapper, StyledLink } from "@src/theme/Global.styles";
import { useSelector } from "react-redux";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { COLORS } from "@src/lib/constants/colors";
import { useMemo } from "react";
import { transformImagePath } from "@src/utils/commonFn";
import StyledText from "@src/components/Global/Mui/StyledText";
import DOMPurify from "isomorphic-dompurify";
import { East, InsertPhoto } from "@mui/icons-material";
import { ROUTES } from "@src/lib/constants/routes";
import ReadMore from "@src/components/Global/Mui/ReadMore";

import { styles } from "./weddingTalesFeatured.styles";

function WeddingTalesFeatured() {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const trendingWeddingTale = useSelector(selectTrendingWeddingTales)[0];
  const sanitizedContent = DOMPurify.sanitize(trendingWeddingTale?.description || "");
  const detailPageUrl = `${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${trendingWeddingTale?.slug}`;

  const assets = useMemo(
    () =>
      trendingWeddingTale?.assets?.slice(0, 3)?.map((item) => transformImagePath(item?.assetUrl)) ||
      [],
    [trendingWeddingTale?.assets]
  );

  const title = useMemo(
    () => `${trendingWeddingTale?.groomName} & ${trendingWeddingTale?.brideName}'s Wedding Story`,
    [trendingWeddingTale?.brideName, trendingWeddingTale?.groomName]
  );

  const highlightTitle = useMemo(
    () => `${trendingWeddingTale?.groomName} & ${trendingWeddingTale?.brideName}'s`,
    [trendingWeddingTale?.brideName, trendingWeddingTale?.groomName]
  );

  return (
    <SectionWrapper component="section">
      <Container>
        <Box mb={4}>
          <Stack direction="row" mb={1} gap={isSDown ? 1 : 2} css={globalStyles.headingWrapper}>
            <StyledText
              variant="h2"
              title="Spotlight Wedding Story"
              textTransform="capitalize"
              highlights={[
                {
                  text: "Spotlight",
                  props: {
                    as: "span",
                    variant: "h2",
                  },
                },
              ]}
            />
            {!isSDown && <img src="/assets/svg/headingArrowRight.svg" alt="Right Arrow" />}
          </Stack>
          <ReadMore opacity="0.5" maxCharacterCount={200}>
            Every month, we shine a light on a special couple and their unique wedding journey.
            Discover this month&apos;s spotlight story, selected for its inspiring themes and
            beautiful execution.
          </ReadMore>
        </Box>
        <Paper css={styles.cardWrapper} elevation={2}>
          <Grid container height="100%">
            <Grid item xs={12} lg={5} height="100%">
              <Stack direction="column" p={4} alignItems="flex-start" spacing={2}>
                <StyledPara color={COLORS.GLOBAL.SECONDARY1}>
                  {moment(trendingWeddingTale?.weddingDate, "DD/MM?YYYY").format("MMMM Do YYYY")}
                </StyledPara>
                <Box css={styles.textWrapper}>
                  <StyledText
                    variant="h3"
                    title={title}
                    fontWeight="500"
                    textTransform="capitalize"
                    highlights={[
                      {
                        text: highlightTitle,
                        props: {
                          as: "span",
                          variant: "h3",
                          fontWeight: "bold",
                        },
                      },
                    ]}
                  />
                  <StyledPara opacity="0.5" lineHeight={1.8}>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: `${sanitizedContent.substring(0, 100)}...`,
                      }}
                    />
                  </StyledPara>
                </Box>

                <StyledLink href={detailPageUrl} css={styles.link}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <StyledPara>Read Full Story</StyledPara>
                    <East />
                  </Stack>
                </StyledLink>
              </Stack>
            </Grid>
            <Grid item xs={12} lg={7} height="100%">
              <Stack direction="row" css={styles.imageGrid}>
                <Box flex="1">
                  <StyledLink href={detailPageUrl}>
                    <ImageSrc sx={{ backgroundImage: `url(${assets[0]})` }} />
                  </StyledLink>
                </Box>
                <Stack direction="column" flex="1">
                  <Box height="50%">
                    <StyledLink href={detailPageUrl}>
                      <ImageSrc sx={{ backgroundImage: `url(${assets[1]})` }} />
                    </StyledLink>
                  </Box>
                  <Box height="50%" css={styles.imageOverlay}>
                    <StyledLink href={detailPageUrl}>
                      <ImageSrc sx={{ backgroundImage: `url(${assets[2]})` }} />
                      <Stack direction="row" css={styles.infoText} alignItems="center">
                        <StyledPara>+ {trendingWeddingTale?.assets?.length || 0 - 3}</StyledPara>
                        <InsertPhoto />
                      </Stack>
                    </StyledLink>
                  </Box>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTalesFeatured;
