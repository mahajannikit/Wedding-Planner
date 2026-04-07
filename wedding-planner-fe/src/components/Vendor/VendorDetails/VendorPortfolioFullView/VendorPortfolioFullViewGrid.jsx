/* eslint-disable indent */
import { Box, IconButton, ImageList, ImageListItem, Stack } from "@mui/material";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import { transformImagePath } from "@src/utils/commonFn";
import React, { useState } from "react";
import { AspectRatio, InsertPhoto, PlayCircleOutline } from "@mui/icons-material";
import StyledImageWithText from "@src/components/Global/Mui/StyledImageWithText";
import AssetPreviewModal from "@src/components/Global/AssetPreviewModal/AssetPreviewModal";
import StyledTag from "@src/components/Global/Tag/StyledTag";
import { styles } from "./vendorPortfolioFullView.styles";
import VendorPortfolioAlbumDetailModal from "./VendorPortfolioAlbumDetailModal";

function VendorPortfolioFullViewGrid({ portfolioType, allAlbumData, data }) {
  const [isAlbumDetailModalOpen, setIsAlbumDetailModalOpen] = useState(null);
  const [previewLink, setPreviewLink] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);

  // @ Handlers

  const handleCloseAlbumDetailModal = () => setIsAlbumDetailModalOpen(null);

  const handleOpenAlbumDetailModal = (albumName) => {
    setIsAlbumDetailModalOpen(albumName);
  };

  const openPreviewModal = (assetData, index) => {
    if (portfolioType === PORTFOLIO_TYPE.PHOTOS) {
      setGalleryItems(data);
    } else if (portfolioType === PORTFOLIO_TYPE.ALBUM && isAlbumDetailModalOpen) {
      setGalleryItems(allAlbumData[isAlbumDetailModalOpen]);
    } else if (portfolioType === PORTFOLIO_TYPE.VIDEOS) {
      setGalleryItems(data);
    }

    setPreviewLink({
      link: assetData?.assetType === "video" ? assetData.videoUrl : assetData.assetUrl,
      type: assetData.assetType,
      galleryItems,
      startIndex: index,
    });
  };

  const renderOverlayIcons = (item, isVideo = false) => (
    <Stack direction="row" justifyContent="flex-end" p={0.5} css={styles.iconWrapper}>
      <IconButton color="inherit" onClick={() => {}}>
        {isVideo ? <PlayCircleOutline /> : <AspectRatio />}
      </IconButton>
    </Stack>
  );

  const renderGridItem = (itemData) => {
    switch (portfolioType) {
      case PORTFOLIO_TYPE.PHOTOS:
      case PORTFOLIO_TYPE.VIDEOS:
        return (
          <>
            <img src={transformImagePath(itemData.assetUrl)} alt={itemData._id} loading="lazy" />
            {renderOverlayIcons(itemData, itemData?.assetType === "video")}
          </>
        );
      case PORTFOLIO_TYPE.ALBUM:
        return (
          <StyledImageWithText
            handleClick={() => handleOpenAlbumDetailModal(itemData)}
            imageSrc={transformImagePath(allAlbumData[itemData][0]?.assetUrl)}
            overlayText={allAlbumData[itemData][0]?.album}
            customContainerStyles={styles.albumGridItem}
            IconComponent={
              <StyledTag
                label={allAlbumData[itemData].length}
                Icon={InsertPhoto}
                customStyles={styles.styledTag}
                textProps={{
                  variant: "p6",
                }}
              />
            }
          />
        );
      default:
        return <>No Matched found for portfolio type</>;
    }
  };

  return (
    <Box>
      <ImageList variant="masonry" css={styles.imageListWrapper} rowHeight={200} gap={16}>
        {data.map((item, _index) => (
          <ImageListItem
            key={item._id}
            css={styles.imageListItem}
            onClick={() => portfolioType !== PORTFOLIO_TYPE.ALBUM && openPreviewModal(item, _index)}
          >
            {renderGridItem(item)}
          </ImageListItem>
        ))}
      </ImageList>
      {Boolean(isAlbumDetailModalOpen) && (
        <VendorPortfolioAlbumDetailModal
          isOpen={Boolean(isAlbumDetailModalOpen)}
          handleModalClose={handleCloseAlbumDetailModal}
          albumName={isAlbumDetailModalOpen}
          albumData={allAlbumData[isAlbumDetailModalOpen]}
          openPreviewModal={openPreviewModal}
        />
      )}
      <AssetPreviewModal
        previewLink={previewLink}
        handleClose={() => setPreviewLink(null)}
        galleryItems={galleryItems}
      />
    </Box>
  );
}

export default VendorPortfolioFullViewGrid;
