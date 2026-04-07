import { Box, Button, Stack, Typography } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import React from "react";
import { styles } from "./vendorAuth.styles";

function VendorAuthContent({ authFormData, toggleAuthFormVariant }) {
  return (
    <Stack flex={1} justifyContent="space-between">
      <Box css={styles.headingWrapper}>
        <StyledPara textAlign="center" textTransform="uppercase">
          {authFormData.caption}
        </StyledPara>
        <StyledText
          title={authFormData.title}
          variant="h2"
          textAlign="center"
          highlights={[
            {
              text: authFormData.highlight,
              props: {
                as: "span",
                variant: "h2",
              },
            },
          ]}
        />

        <Stack direction="column" alignItems="center" justifyContent="center" spacing={1} mt={4}>
          <Typography variant="p6">{authFormData.redirectAuthText}</Typography>
          <Button variant="outlined" size="small" onClick={toggleAuthFormVariant}>
            {authFormData.redirectAuthBtnText}
          </Button>
        </Stack>
      </Box>
      <Stack
        justifySelf="flex-end"
        alignItems="center"
        justifyContent="center"
        css={styles.aboutUsWrapper}
      >
        <Typography variant="p4" textAlign="center">
          {authFormData.heroContent.heading}
        </Typography>
        <StyledPara variant="p6" textAlign="center">
          {authFormData.heroContent.para}
        </StyledPara>
      </Stack>
    </Stack>
  );
}

export default VendorAuthContent;
