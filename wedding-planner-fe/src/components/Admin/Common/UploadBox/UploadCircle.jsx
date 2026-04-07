/* eslint-disable @next/next/no-img-element */
import React, { useRef } from "react";
import { Box, IconButton, Badge, Tooltip } from "@mui/material";
import { CameraAlt as CameraIcon, Edit as EditIcon } from "@mui/icons-material";
import { styles } from "./upload.styles";

function UploadCircle({ tooltip, inputName, thumbnail, handleThumbnailChange, customStyles }) {
  const ref = useRef(null);
  return (
    <Box css={[styles.circleBoxWrapper, customStyles]} onClick={() => ref.current.click()}>
      <Tooltip title={tooltip} css={styles.tooltip}>
        <input
          ref={ref}
          name={inputName}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleThumbnailChange}
        />
        {thumbnail ? (
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            badgeContent={
              <IconButton color="primary" size="small">
                <EditIcon fontSize="inherit" />
              </IconButton>
            }
          >
            <img src={thumbnail} alt="Thumbnail" />
          </Badge>
        ) : (
          <CameraIcon fontSize="large" color="primary" />
        )}
      </Tooltip>
    </Box>
  );
}

export default UploadCircle;
