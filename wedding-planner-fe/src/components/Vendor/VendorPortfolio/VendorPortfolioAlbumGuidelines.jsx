import { Box, Divider, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import { generateRandomKey } from "@src/utils/generate.utils";
import React from "react";
import { styles } from "./vendorPortfolio.styles";

const guidelines = [
  {
    title: "1. First Image",
    items: [
      "- Your first uploaded image will be your cover image.",
      "- The size of the image must be 1200x800 pixels (Landscape Image).",
    ],
  },
  {
    title: "2. Image Quality",
    items: [
      "- Ensure images are high-resolution (minimum 1920x1080 pixels) for clarity.",
      "- Avoid uploading blurry or pixelated photos.",
    ],
  },
  {
    title: "3. File Format",
    items: [
      "- Acceptable formats: JPEG, PNG, or TIFF.",
      "- Ensure files do not exceed the maximum size limit of 5MB per image.",
    ],
  },
  {
    title: "4. Orientation and Cropping",
    items: [
      "- Prefer landscape orientation for consistency.",
      "- Crop images to remove unnecessary elements, focusing on the main subject.",
    ],
  },
  {
    title: "5. Brand and Contact Information",
    items: [
      "- Avoid including logos, watermarks, or any contact details within the image or video content. This ensures a clean and uniform look across your portfolio.",
    ],
  },
];

function VendorPortfolioAlbumGuidelines() {
  return (
    <>
      <Box>
        <Typography variant="p5" color="primary" gutterBottom>
          Image Uploading Guidelines for Your Portfolio
        </Typography>
        <List css={styles.listItemWrapper}>
          {guidelines.map((guideline) => (
            <Stack key={generateRandomKey(guideline.title)}>
              <Typography variant="h6">{guideline.title}</Typography>
              <List dense>
                {guideline.items.map((item) => (
                  <ListItem key={generateRandomKey(item[0])} disablePadding>
                    <ListItemText primary={item} css={styles.listItemText} />
                  </ListItem>
                ))}
              </List>
            </Stack>
          ))}
        </List>
      </Box>
      <Divider />
    </>
  );
}

export default VendorPortfolioAlbumGuidelines;
