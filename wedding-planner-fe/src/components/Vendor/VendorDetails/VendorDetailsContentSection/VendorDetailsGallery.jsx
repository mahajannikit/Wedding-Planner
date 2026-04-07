/* eslint-disable indent */
import { Box, Button, ButtonGroup, Grid, Stack, Typography, useMediaQuery } from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import { useState } from "react";
import { East, InsertPhoto, PhotoAlbum, VideoCameraBack } from "@mui/icons-material";
import StyledImageWithText from "@src/components/Global/Mui/StyledImageWithText";
import StyledTag from "@src/components/Global/Tag/StyledTag";
import VideoCard from "@src/components/Global/VideoCard/VideoCard";
import { filterOutVendorPortfolio, formatNumber, transformImagePath } from "@src/utils/commonFn";
import { useRouter } from "next/router";
import AssetPreviewModal from "@src/components/Global/AssetPreviewModal/AssetPreviewModal";
import { ImageSrc } from "@src/theme/Global.styles";
import { styles } from "./vendorDetailsContent.styles";
import VendorPortfolioAlbumDetailModal from "../VendorPortfolioFullView/VendorPortfolioAlbumDetailModal";

const PORTFOLIO_TYPE = {
  ALBUM: "ALBUM",
  PHOTOS: "PHOTOS",
  VIDEOS: "VIDEOS",
};

function PhotosGridItem({ assetUrl, handleClick }) {
  return (
    <Box css={styles.imageGridItem} onClick={handleClick}>
      <ImageSrc
        sx={{
          backgroundImage: `url(${transformImagePath(assetUrl)})`,
          backgroundPosition: "center 10%",
        }}
      />
    </Box>
  );
}

function VendorDetailsGallery({ id, vendorData }) {
  const router = useRouter();
  const isSmUp = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  const [isAlbumDetailModalOpen, setIsAlbumDetailModalOpen] = useState(null);
  const [previewLink, setPreviewLink] = useState(null);

  const { allPhotos, photosByAlbum, videos } = filterOutVendorPortfolio(
    vendorData?.portfolio || []
  );

  const data = {
    [PORTFOLIO_TYPE.PHOTOS]: allPhotos,
    [PORTFOLIO_TYPE.ALBUM]: Object.keys(photosByAlbum),
    [PORTFOLIO_TYPE.VIDEOS]: videos,
  };
  const [activePortfolioType, setActivePortfolioType] = useState(PORTFOLIO_TYPE.PHOTOS);
  const [galleryItems, setGalleryItems] = useState([]);

  const handleCloseAlbumDetailModal = () => setIsAlbumDetailModalOpen(null);

  const handleOpenAlbumDetailModal = (albumName) => {
    setIsAlbumDetailModalOpen(albumName);
  };

  const openPreviewModal = (assetData, index) => {
    if (activePortfolioType === PORTFOLIO_TYPE.PHOTOS) {
      setGalleryItems(allPhotos);
    } else if (activePortfolioType === PORTFOLIO_TYPE.ALBUM && isAlbumDetailModalOpen) {
      setGalleryItems(photosByAlbum[isAlbumDetailModalOpen]);
    } else if (activePortfolioType === PORTFOLIO_TYPE.VIDEOS) {
      setGalleryItems(videos);
    }

    setPreviewLink({
      link: assetData?.assetType === "video" ? assetData.videoUrl : assetData.assetUrl,
      type: assetData.assetType,
      galleryItems: allPhotos,
      startIndex: index,
    });
  };

  const handleSliderChange = (value) => () => {
    setActivePortfolioType(value);
  };

  const isButtonActive = (portfolioType) => portfolioType === activePortfolioType;

  const redirectToViewMore = () => {
    router.push(`${window.location.href}/portfolio?type=${activePortfolioType}`);
  };

  const renderImageGridItem = (imgData, index) => {
    switch (activePortfolioType) {
      case PORTFOLIO_TYPE.PHOTOS:
        return <PhotosGridItem {...imgData} handleClick={() => openPreviewModal(imgData, index)} />;
      case PORTFOLIO_TYPE.ALBUM:
        return (
          <StyledImageWithText
            handleClick={() => handleOpenAlbumDetailModal(imgData)}
            imageSrc={transformImagePath(photosByAlbum[imgData][0]?.assetUrl)}
            overlayText={photosByAlbum[imgData][0]?.album}
            customContainerStyles={styles.albumGridItem}
            IconComponent={
              <StyledTag
                label={photosByAlbum[imgData].length}
                Icon={InsertPhoto}
                customStyles={styles.styledTag}
                textProps={{
                  variant: "p6",
                }}
              />
            }
          />
        );

      case PORTFOLIO_TYPE.VIDEOS:
        return (
          <VideoCard
            thumbnail={transformImagePath(imgData.assetUrl)}
            videoUrl={imgData.videoUrl}
            customContainerStyles={styles.albumGridItem}
          />
        );

      default:
        return <Typography>No Matched Element</Typography>;
    }
  };

  return (
    <Stack id={id} direction="column" spacing={2} css={styles.contentItemWrapper}>
      <Stack
        direction={isSmUp ? "row" : "column"}
        spacing={isSmUp ? 0 : 1}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h4" fontWeight="500">
          Gallery
        </Typography>
        <ButtonGroup size="small" variant="outlined" aria-label="Basic button group">
          {allPhotos?.length ? (
            <Button
              size={isSmUp ? "medium" : "small"}
              variant={isButtonActive(PORTFOLIO_TYPE.PHOTOS) ? "contained" : "outlined"}
              startIcon={<InsertPhoto fontSize="small" />}
              onClick={handleSliderChange(PORTFOLIO_TYPE.PHOTOS)}
            >
              {formatNumber(allPhotos?.length)} Photos
            </Button>
          ) : null}

          {Object.keys(photosByAlbum || {}).length ? (
            <Button
              size={isSmUp ? "medium" : "small"}
              variant={isButtonActive(PORTFOLIO_TYPE.ALBUM) ? "contained" : "outlined"}
              startIcon={<PhotoAlbum fontSize="small" />}
              onClick={handleSliderChange(PORTFOLIO_TYPE.ALBUM)}
            >
              {formatNumber(Object.keys(photosByAlbum || {}).length)} Albums
            </Button>
          ) : null}
          {videos.length ? (
            <Button
              size={isSmUp ? "medium" : "small"}
              variant={isButtonActive(PORTFOLIO_TYPE.VIDEOS) ? "contained" : "outlined"}
              startIcon={<VideoCameraBack fontSize="small" />}
              onClick={handleSliderChange(PORTFOLIO_TYPE.VIDEOS)}
            >
              {formatNumber(videos.length)} Videos
            </Button>
          ) : null}
        </ButtonGroup>
      </Stack>
      <Grid container spacing={2} width="100%">
        {(data[activePortfolioType] || []).slice(0, 7).map((imgData, index) => (
          <Grid css={styles.gridItem} item xs={6} sm={4} md={3} key={generateRandomKey()}>
            {renderImageGridItem(imgData, index)}
          </Grid>
        ))}
        {(data[activePortfolioType] || []).length > 8 && (
          <Grid item xs={6} sm={4} md={3}>
            <Box css={styles.viewMoreItem}>
              <Button variant="contained" endIcon={<East />} onClick={redirectToViewMore}>
                <Typography variant="p4">View More</Typography>
              </Button>
            </Box>
          </Grid>
        )}
        {Boolean(isAlbumDetailModalOpen) && (
          <VendorPortfolioAlbumDetailModal
            isOpen={Boolean(isAlbumDetailModalOpen)}
            handleModalClose={handleCloseAlbumDetailModal}
            albumName={isAlbumDetailModalOpen}
            albumData={photosByAlbum[isAlbumDetailModalOpen]}
            openPreviewModal={openPreviewModal}
          />
        )}
        <AssetPreviewModal
          previewLink={previewLink}
          handleClose={() => setPreviewLink(null)}
          galleryItems={galleryItems}
        />
      </Grid>
    </Stack>
  );
}

export default VendorDetailsGallery;
