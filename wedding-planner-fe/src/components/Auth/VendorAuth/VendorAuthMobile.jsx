import { Box, Button, Stack, Typography } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import StyledText from "@src/components/Global/Mui/StyledText";
import { authFormVariantEnum } from "@src/lib/constants/auth.constants";
import VendorAuthForm from "./VendorAuthForm";
import { styles } from "./vendorAuth.styles";

function VendorAuthMobile({ authFormVariant, contentData, authFormData, toggleAuthFormVariant }) {
  return (
    <Box css={styles.mobileContainer}>
      <Stack spacing={4} css={styles.mobileWrapper}>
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
        </Box>
        <Stack
          css={styles.formWrapper}
          direction="column"
          alignItems="center"
          justifyContent="center"
        >
          {authFormVariant === authFormVariantEnum.LOGIN_FORM ? (
            <VendorAuthForm authFormData={contentData.loginForm} />
          ) : (
            <VendorAuthForm authFormData={contentData.signUpForm} />
          )}
        </Stack>
        <Stack direction="column" alignItems="center" justifyContent="center" spacing={1} mt={4}>
          <Typography variant="p6">{authFormData.redirectAuthText}</Typography>
          <Button variant="outlined" size="small" onClick={toggleAuthFormVariant}>
            {authFormData.redirectAuthBtnText}
          </Button>
        </Stack>
      </Stack>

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
    </Box>
  );
}

export default VendorAuthMobile;
