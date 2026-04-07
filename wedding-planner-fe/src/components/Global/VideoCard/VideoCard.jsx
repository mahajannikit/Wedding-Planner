import { useState } from "react";
import { Box, IconButton,  Typography } from "@mui/material";
import { PlayCircleOutline } from "@mui/icons-material";
import { styles } from "./videoCard.styles";
import AssetPreviewModal from "../AssetPreviewModal/AssetPreviewModal";

function VideoCard({
  thumbnail,
  overlayText,
  videoUrl,
  previewIcon = true,
  customContainerStyles,
}) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={[styles.boxWrapper, customContainerStyles]}>
      <img src={thumbnail} alt={overlayText} />
      {previewIcon && (
        <IconButton onClick={handleOpen} css={styles.previewIcon}>
          <PlayCircleOutline sx={{ fontSize: "inherit" }} />
        </IconButton>
      )}

      {overlayText && (
        <Box css={styles.overlayTextContainer}>
          <Typography variant="h6" color="white">
            {overlayText}
          </Typography>
        </Box>
      )}
      {open && (
        <AssetPreviewModal
          previewLink={{
            type: "video",
            link: videoUrl,
          }}
          handleClose={handleClose}
        />
      )}
    </Box>
  );
}

export default VideoCard;
