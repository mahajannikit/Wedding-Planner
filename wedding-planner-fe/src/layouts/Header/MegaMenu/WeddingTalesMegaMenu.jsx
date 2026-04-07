import { Box, Grid, Stack, Typography } from "@mui/material";
import React, { useMemo } from "react";
import Lists from "@src/components/Global/Lists/Lists";
import { useSelector } from "react-redux";
import { selectSiteGlobals, selectTrendingWeddingTales } from "@src/store/slices/siteGlobals";
import StyledImageWithText from "@src/components/Global/Mui/StyledImageWithText";
import { generateRandomKey } from "@src/utils/generate.utils";
import { ROUTES } from "@src/lib/constants/routes";
import { transformImagePath } from "@src/utils/commonFn";
import { useRouter } from "next/router";
import { styles } from "../header.styles";

function WeddingTalesMegaMenu() {
  const router = useRouter();
  const siteGlobals = useSelector(selectSiteGlobals);
  const trendingWeddingTales = useSelector(selectTrendingWeddingTales)[0] || null;

  const weddingThemes = useMemo(() => {
    const temp = siteGlobals?.weddingThemes.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.WEDDING_TALES.INDEX}?weddingTheme=${item.categorySlug.slice(0)}`,
    }));
    if (siteGlobals?.weddingThemes?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.WEDDING_TALES.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.weddingThemes]);

  const weddingCultures = useMemo(() => {
    const temp = siteGlobals?.weddingCultures.slice(0, 5).map((item) => ({
      id: item._id,
      label: item.categoryName,
      href: `${ROUTES.WEDDING_TALES.INDEX}?weddingCulture=${item.categorySlug.slice(0)}`,
    }));
    if (siteGlobals?.weddingCultures?.length > 5) {
      temp.push({
        id: generateRandomKey(),
        label: "more...",
        href: `${ROUTES.WEDDING_TALES.INDEX}`,
      });
    }

    return temp;
  }, [siteGlobals?.weddingCultures]);

  const linksData = useMemo(
    () => [
      {
        heading: "By Wedding Theme",
        href: ROUTES.WEDDING_TALES.INDEX,
        links: weddingThemes,
      },
      {
        heading: "By Wedding Culture",
        href: ROUTES.WEDDING_TALES.INDEX,
        links: weddingCultures,
      },
    ],
    [weddingCultures, weddingThemes]
  );

  const handleTrendingTaleClick = () => {
    router.push(`${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${trendingWeddingTales?.slug}`);
  };

  return (
    <Stack direction="row" spacing={2}>
      <Grid container spacing={2} css={styles.megaMenuContentWrapper}>
        <Grid item xs={4} direction="column">
          <Typography variant="p5" fontWeight="bold" css={styles.venuesMegaMenuListHeading}>
            Latest Wedding Tales
          </Typography>
          <Box css={styles.styledImage} py={2} onClick={handleTrendingTaleClick}>
            <StyledImageWithText
              imageSrc={transformImagePath(trendingWeddingTales?.banner)}
              overlayText={`${trendingWeddingTales?.groomName} & ${trendingWeddingTales?.brideName}`}
            />
          </Box>
        </Grid>
        {linksData.map((data) => (
          <Grid item xs={4} key={data?.heading}>
            <Lists
              heading={data?.heading}
              headingLink={data?.href}
              links={data?.links}
              customHeadingStyles={styles.venuesMegaMenuListHeading}
              customLinkStyles={styles.venuesMegaMenuListLinks}
            />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

export default WeddingTalesMegaMenu;
