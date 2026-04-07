/* eslint-disable react/no-danger */
/* eslint-disable indent */
import DOMPurify from "isomorphic-dompurify";
import { useEffect, useMemo, useState } from "react";
import { filterOutVendorPortfolio, replaceH2WithH3, transformImagePath } from "@src/utils/commonFn";
import { ImageSrc, SectionWrapper, StyledLink, SubSectionWrapper } from "@src/theme/Global.styles";
import {
  Box,
  Container,
  Grid,
  ImageList,
  ImageListItem,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { ROUTES } from "@src/lib/constants/routes";
import { Visibility } from "@mui/icons-material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import LabelWithValueBox from "@src/components/Global/Mui/LabelWithValueBox";
import { COLORS } from "@src/lib/constants/colors";
import { generateRandomKey } from "@src/utils/generate.utils";
import ShareBox from "@src/components/Global/Share/ShareBox";
import AssetPreviewModal from "@src/components/Global/AssetPreviewModal/AssetPreviewModal";

import { incrementView } from "@src/services/api/view.service";
import { styles } from "./weddingTalesDetailsMain.styles";
import WeddingTalesInfoBox from "../../WeddingTalesInfoBox/WeddingTalesInfoBox";

function WeddingTalesDetailsMain({ weddingDetails }) {
  const isSDown = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  useEffect(() => {
    const timeout = setTimeout(
      () => incrementView({ categoryId: weddingDetails._id, categoryName: "wedding" }),
      5000
    );
    return () => clearTimeout(timeout);
  }, [weddingDetails._id]);
  const postUrl = window.location.href;
  const { photosByAlbum } = filterOutVendorPortfolio(weddingDetails?.assets);
  const alteredDescription = replaceH2WithH3(weddingDetails?.description);
  const sanitizedDescription = DOMPurify.sanitize(alteredDescription);

  const [activeAlbum, setActiveAlbum] = useState(() => {
    if (Object.keys(photosByAlbum)?.length) {
      return Object.keys(photosByAlbum)[0];
    }
    return "";
  });
  const [previewLink, setPreviewLink] = useState(null);

  const infoText = useMemo(
    () => `${weddingDetails?.groomName} & ${weddingDetails?.brideName}`,
    [weddingDetails?.brideName, weddingDetails?.groomName]
  );

  const weddingCity = useMemo(
    () =>
      `${weddingDetails?.cityDetails?.name}, ${weddingDetails?.cityDetails?.state?.abbreviation}`,
    [weddingDetails?.cityDetails?.name, weddingDetails?.cityDetails?.state?.abbreviation]
  );

  // @ Handlers:
  const handleAlbumNameClick = (name) => {
    setActiveAlbum(name);
  };

  const handleClosePreview = () => {
    setPreviewLink(null);
  };

  const handleOpenPreview = (link) => {
    setPreviewLink({
      link,
      type: "image",
    });
  };

  const galleryItems = photosByAlbum[activeAlbum] || [];

  return (
    <SectionWrapper component="section" pt="0!important">
      <Container>
        <Stack direction="column" spacing={2}>
          <Stack direction="column" spacing={1}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={{ xs: 1, sm: 0 }}
            >
              <Stack direction="row" spacing={1}>
                <Tooltip title="Wedding Theme">
                  <StyledLink
                    href={{
                      pathname: ROUTES.WEDDING_TALES.INDEX,
                      query: {
                        weddingTheme: weddingDetails?.weddingThemeDetails?.categorySlug?.slice(0),
                      },
                    }}
                  >
                    <Typography variant="p6" color="primary" css={styles.categoryName}>
                      {weddingDetails?.weddingThemeDetails?.categoryName}
                    </Typography>
                  </StyledLink>
                </Tooltip>
                <span>•</span>
                <Tooltip title="Wedding Culture">
                  <StyledLink
                    href={{
                      pathname: ROUTES.WEDDING_TALES.INDEX,
                      query: {
                        weddingCulture:
                          weddingDetails?.weddingCultureDetails?.categorySlug?.slice(0),
                      },
                    }}
                  >
                    <Typography variant="p6" color="primary" css={styles.categoryName}>
                      {weddingDetails?.weddingCultureDetails?.categoryName}
                    </Typography>
                  </StyledLink>
                </Tooltip>
              </Stack>

              <Stack direction="row" alignItems="center" spacing={1}>
                <Visibility fontSize="small" />
                <StyledPara>{weddingDetails?.views} views</StyledPara>
              </Stack>
            </Stack>
            <Typography
              variant="h2"
              fontWeight={500}
              textTransform="capitalize"
              css={styles.heading}
            >
              {weddingDetails?.title}
            </Typography>
          </Stack>
          <Box css={styles.bannerWrapper}>
            <ImageSrc
              sx={{ backgroundImage: `url('${transformImagePath(weddingDetails?.banner)}')` }}
            />
            <WeddingTalesInfoBox
              title={infoText}
              city={weddingCity}
              date={weddingDetails?.weddingDate}
            />
          </Box>
          {/* Tagged Vendors Section */}
          <SubSectionWrapper>
            <Stack
              direction="row"
              mb={2}
              alignItems="center"
              justifyContent={{ xs: "flex-start", sm: "center" }}
              gap={isSDown ? 1 : 2}
            >
              {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
              <Typography variant="h4" css={styles.subSectionHeading}>
                Associated Vendors
              </Typography>
              <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />
            </Stack>
            {weddingDetails?.taggedVendorData?.length ? (
              <Grid container gap={3}>
                {weddingDetails?.taggedVendorData.map((item) => (
                  <Grid key={item} item xs={6} md={4} lg={3}>
                    <LabelWithValueBox
                      label={item?.categoryDetails?.categoryName}
                      value={item?.businessName}
                      href={`${ROUTES.VENDOR.DETAILS}/${item?.vendorSlug}`}
                      color={COLORS.GLOBAL.PRIMARY1}
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <StyledPara textAlign="center">No Vendors Associated</StyledPara>
            )}
          </SubSectionWrapper>
          {/* Gallery Section */}
          <SubSectionWrapper>
            <Stack
              direction="row"
              mb={2}
              alignItems="center"
              justifyContent={{ xs: "flex-start", sm: "center" }}
              gap={isSDown ? 1 : 2}
            >
              {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
              <Typography variant="h4" css={styles.subSectionHeading}>
                Albums
              </Typography>
              <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />
            </Stack>
            {Object.keys(photosByAlbum)?.length ? (
              <Stack
                direction="row"
                spacing={2}
                flexWrap="wrap"
                alignItems="center"
                justifyContent="center"
              >
                {Object.keys(photosByAlbum)?.map((item) => (
                  <StyledPara
                    onClick={() => handleAlbumNameClick(item)}
                    color={activeAlbum === item ? COLORS.GLOBAL.PRIMARY2 : "inherit"}
                    fontWeight="500"
                    key={generateRandomKey()}
                    textTransform="capitalize"
                    css={[styles.albumName, activeAlbum === item && styles.activeAlbumName]}
                  >
                    {item}({photosByAlbum[item]?.length})
                  </StyledPara>
                ))}
              </Stack>
            ) : (
              <StyledPara>No Albums Found</StyledPara>
            )}
            <ImageList css={styles.imageListWrapper} variant="masonry" rowHeight={200} gap={16}>
              {photosByAlbum[activeAlbum]
                ? photosByAlbum[activeAlbum].map((item) => (
                    <ImageListItem
                      key={item._id}
                      css={styles.imageListItem}
                      onClick={() => handleOpenPreview(item?.assetUrl)}
                    >
                      <ImageSrc
                        sx={{
                          backgroundPosition: "center",
                          backgroundImage: `url(${transformImagePath(item.assetUrl)})`,
                        }}
                      />
                    </ImageListItem>
                  ))
                : ""}
            </ImageList>
          </SubSectionWrapper>
          {/* Description */}
          <SubSectionWrapper>
            <Stack direction="column" spacing={2}>
              <Stack
                direction="row"
                mb={2}
                alignItems="center"
                justifyContent={{ xs: "flex-start", sm: "center" }}
                gap={isSDown ? 1 : 2}
              >
                {!isSDown && <img src="/assets/svg/headingArrowLeft.svg" alt="leftArrow" />}
                <Typography variant="h4" css={styles.subSectionHeading}>
                  Love Story Overview
                </Typography>
                <img src="/assets/svg/headingArrowRight.svg" alt="rightArrow" />
              </Stack>
              <Box pt={1} css={styles.descriptionWrapper} className="parsed-html-wrapper">
                <span
                  dangerouslySetInnerHTML={{
                    __html: sanitizedDescription,
                  }}
                />
              </Box>
              <ShareBox url={postUrl} description={weddingDetails?.description} />
            </Stack>
          </SubSectionWrapper>
        </Stack>
        <AssetPreviewModal
          previewLink={previewLink}
          handleClose={handleClosePreview}
          galleryItems={galleryItems}
        />
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTalesDetailsMain;
