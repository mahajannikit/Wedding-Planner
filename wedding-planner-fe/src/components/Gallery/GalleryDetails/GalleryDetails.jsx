/* eslint-disable indent */
import { Box, Container, Divider, Grid, Stack, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { transformImagePath } from "@src/utils/commonFn";
// import { FavoriteBorder } from "@mui/icons-material";
import { ASSET_SOURCE_TYPE } from "@src/lib/constants/assets.constants";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import Link from "next/link";
import { ROUTES } from "@src/lib/constants/routes";
import { COLORS } from "@src/lib/constants/colors";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useRouter } from "next/router";
// import ShareButton from "@src/components/Global/Share/Share";
import { incrementView } from "@src/services/api/view.service";
import { useEffect } from "react";
import { styles } from "./galleryDetails.styles";

function GalleryDetails({ assetDetails }) {
  const router = useRouter();
  useEffect(() => {
    const timeout = setTimeout(
      () => incrementView({ categoryId: assetDetails._id, categoryName: "asset" }),
      5000
    );
    return () => clearTimeout(timeout);
  }, [assetDetails?._id]);
  const redirectToTagPage = (label) => {
    router.push(`${ROUTES.GALLERY.INDEX}${label}`);
  };

  const renderTitle = () => {
    switch (assetDetails?.sourceType) {
      case ASSET_SOURCE_TYPE.WEDDING_INVITE:
        return (
          <Box>
            <Typography variant="h4" gutterBottom>
              From Wedding Invites
            </Typography>
            {assetDetails?.linkedInvite?.length ? (
              <Link
                css={styles.link}
                href={`${ROUTES.INVITES.INVITE_DETAILS}/${assetDetails?.linkedInvite[0]?.inviteSlug}`}
              >
                <StyledPara gutterBottom>{assetDetails?.linkedInvite[0]?.title}</StyledPara>
              </Link>
            ) : null}
          </Box>
        );

      case ASSET_SOURCE_TYPE.BLOG:
        return (
          <Box>
            <Typography variant="h4" gutterBottom>
              From Blog
            </Typography>
            {assetDetails?.linkedBlog?.length ? (
              <Link
                css={styles.link}
                href={`${ROUTES.BLOG.BLOG_DETAILS}/${assetDetails?.linkedBlog[0]?.slug}`}
              >
                <StyledPara gutterBottom>{assetDetails?.linkedBlog[0]?.title}</StyledPara>
              </Link>
            ) : null}
          </Box>
        );

      case ASSET_SOURCE_TYPE.REAL_WEDDING:
        return (
          <Box>
            <Typography variant="h4" gutterBottom>
              From Real Wedding
            </Typography>
            {assetDetails?.linkedRealWedding?.length ? (
              <Link
                css={styles.link}
                href={`${ROUTES.WEDDING_TALES.WEDDING_DETAILS}/${assetDetails?.linkedRealWedding[0]?.slug}`}
              >
                <StyledPara gutterBottom>
                  {`${assetDetails?.linkedRealWedding[0]?.groomName} & ${assetDetails?.linkedRealWedding[0]?.brideName}`}
                </StyledPara>
              </Link>
            ) : null}
          </Box>
        );

      case ASSET_SOURCE_TYPE.VENDOR_PORTFOLIO:
        return (
          <Box>
            <Typography variant="h4" gutterBottom>
              From Vendor Portfolio
            </Typography>
            {assetDetails?.linkedVendor?.length ? (
              <Link
                css={styles.link}
                href={`${ROUTES.VENDOR.DETAILS}/${assetDetails?.linkedVendor[0]?.vendorSlug}`}
              >
                <StyledPara gutterBottom>{assetDetails?.linkedVendor[0]?.businessName}</StyledPara>
              </Link>
            ) : null}
          </Box>
        );

      default:
        return null;
    }
  };
  return (
    <>
      <SectionWrapper pt="0!important">
        <Container>
          <Grid container css={styles.wrapper}>
            <Grid item xs={12} md={8} css={styles.imageWrapper} p={2}>
              <img
                src={transformImagePath(assetDetails?.assetUrl)}
                alt={assetDetails?.album}
                loading="lazy"
              />
            </Grid>
            <Grid item xs={12} md={4} height="100%" p={4} pt={{ xs: 4, md: 0 }}>
              <Stack height="100%" direction="column" spacing={2}>
                {/* <Stack
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="flex-end"
                  spacing={1}
                >
                  <IconButton aria-label="add to favorites" size="small" css={styles.whishList}>
                    <FavoriteBorder />
                  </IconButton>
                  <ShareButton
                    postUrl={window.location.href}
                    description="Dive into a visual journey with stunning images from our gallery. Click to view breathtaking photography that captures the essence of beauty and creativity. Discover and share inspiring moments today!"
                  />
                </Stack> */}
                {renderTitle()}
                {assetDetails?.tagDetails?.length ? (
                  <Box>
                    <StyledPara opacity="0.6" gutterBottom color={COLORS.GLOBAL.PRIMARY1}>
                      Tags
                    </StyledPara>
                    <Stack direction="row" spacing={1} flexWrap="wrap" rowGap={1} marginTop={1}>
                      {assetDetails?.tagDetails?.map((tag) => (
                        <Box
                          css={styles.tag}
                          key={generateRandomKey(tag)}
                          onClick={() => redirectToTagPage(tag?.tagSlug)}
                        >
                          <Typography variant="body2">{tag?.tagLabel}</Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                ) : null}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </SectionWrapper>
      <Container>
        <Divider />
      </Container>
    </>
  );
}

export default GalleryDetails;
