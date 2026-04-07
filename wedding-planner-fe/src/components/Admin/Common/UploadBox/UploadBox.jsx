
import { Box, Typography } from "@mui/material";
import React, { useMemo, useRef } from "react";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { COLORS } from "@src/lib/constants/colors";
import { styles } from "./upload.styles";

function UploadBox({
  title,
  fileData,
  inputName,
  handleBannerChange,
  customStyles,
  recommendedSize,
  multiple = false,
  error,
  note,
  fileType = "image/*",  // Default to image files
}) {
  const ref = useRef(null);

  const fileName = useMemo(() => {
    if (multiple && fileData && fileData.length > 0) {
      return fileData.map((item) => item.name).join(", ");
    }
    return fileData ? fileData.name || title : title || "Click to upload";
  }, [fileData, multiple, title]);

  return (
    <Box css={[styles.boxWrapper, customStyles]} onClick={() => ref.current.click()}>
      <Typography variant="button" display="block" gutterBottom color="primary" css={styles.text}>
        {fileName}
      </Typography>
      <input
        name={inputName}
        ref={ref}
        type="file"
        style={{ display: "none" }}
        onChange={handleBannerChange}
        accept={fileType} // Accept file type based on prop
        multiple={multiple}
      />
      <Typography variant="caption" display="block" gutterBottom>
        Recommended size: {recommendedSize}
      </Typography>
      {note && (
        <Typography variant="body2" display="block" gutterBottom>
          {note}
        </Typography>
      )}
      {error && (
        <StyledPara variant="body2" color={COLORS.ERROR.main}>
          {error}
        </StyledPara>
      )}
    </Box>
  );
}

export default UploadBox;
