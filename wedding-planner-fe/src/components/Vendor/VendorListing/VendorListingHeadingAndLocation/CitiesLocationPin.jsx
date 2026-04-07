import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import LocationPin from "@assets/icons/locationPin.svg";
import { styles } from "./vendorListingHeadingAndLocation.styles";

function CityLocationPin({ label, imageSrc, onlyText, href, handleClick = () => {} }) {
  return (
    <Stack direction="column" spacing={3} css={styles.cityImage} onClick={() => handleClick(href)}>
      <Stack alignItems="center" css={styles.cityImageContainer}>
        {onlyText ? (
          <Stack alignItems="center" justifyContent="center" css={styles.onlyText}>
            <Typography variant="p6">{onlyText}</Typography>
          </Stack>
        ) : (
          <>
            {" "}
            <Box component="img" src={imageSrc} alt={label} css={styles.cityImageWrapper} />
          </>
        )}

        <LocationPin css={styles.locationPin} />
      </Stack>
      <Typography sx={{ cursor: "pointer" }} variant="p6" mt={1}>
        {label}
      </Typography>
    </Stack>
  );
}

export default CityLocationPin;
