/* eslint-disable no-nested-ternary */
import { Box, IconButton, Modal } from "@mui/material";
import { Close } from "@mui/icons-material";
import React, { useMemo } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import VideoPreview from "./VideoPreview";
import { styles } from "./assetPreview.styles";

function AssetPreviewModal({ previewLink, handleClose, galleryItems }) {
  const formattedGalleryItems = useMemo(
    () =>
      galleryItems?.map((item) => ({
        original: item.assetUrl,
        thumbnail: item.assetUrl,
      })),
    [galleryItems]
  );

  return (
    <Modal open={Boolean(previewLink)} onClose={handleClose} css={styles.modalWrapper}>
      <Box css={styles.modalContainer}>
        {previewLink?.type?.includes("image") ? (
          formattedGalleryItems?.length > 0 ? (
            <ImageGallery
              items={formattedGalleryItems}
              startIndex={previewLink.startIndex || 0}
              infinite
            />
          ) : (
            <p>No images available</p>
          )
        ) : (
          <VideoPreview url={previewLink?.link} />
        )}
        <IconButton onClick={handleClose} css={styles.closePreviewModalBtn}>
          <Close />
        </IconButton>
      </Box>
    </Modal>
  );
}

export default AssetPreviewModal;
