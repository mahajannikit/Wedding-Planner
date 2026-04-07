import React from "react";
import { Box, Typography } from "@mui/material";
import { ImageSrc } from "@src/theme/Global.styles";
import { styles } from "./mui.styles";

function StyledImageWithText({
  imageSrc,
  overlayText,
  customContainerStyles,
  IconComponent,
  handleClick = () => {},
}) {
  return (
    <Box onClick={handleClick} css={[styles.imageOverlayWrapper, customContainerStyles]}>
      <ImageSrc
        sx={{
          backgroundImage: `url(${imageSrc})`,
          backgroundPosition: "center 20%",
        }}
      />
      {IconComponent || ""}
      <Box css={styles.imageOverlayTextContainer}>
        <Typography variant="h6" textTransform="capitalize">
          {overlayText}
        </Typography>
      </Box>
    </Box>
  );
}

export default StyledImageWithText;
