import { useState } from "react";
import { useRouter } from "next/router";
import { Box, Button, Container, Stack, useMediaQuery } from "@mui/material";

import { SectionWrapper } from "@src/theme/Global.styles";
import StyledText from "@src/components/Global/Mui/StyledText";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { authFormVariantEnum } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";

import { styles } from "./userAuth.styles";
import UserAuthForm from "./UserAuthForm";

// Note: this needs to be responsive

const contentData = {
  loginForm: {
    title: "Sign In",
    highlight: "Sign",
    googleLoginText: "Sign in with Google",
    redirectAuthBtnText: "Sign Up",
    vendorRedirectText: "Are you a vendor?",
    vendorRedirectBtnText: "Business Sign In",
    vendorAuthHref: `${ROUTES.VENDOR.LOGIN}?authType=signin`,
    heroContent: {
      heading: "Join the Journey",
      highlight: "Join",
      para: "Create your account and start bringing your wedding vision to life",
      btnText: "Sign Up",
    },
    isLogin: true,
  },
  signUpForm: {
    title: "Create Account",
    highlight: "Account",
    googleLoginText: "Sign up with Google",
    redirectAuthBtnText: "Sign In",
    vendorRedirectText: "Want to join our vendor family?",
    vendorRedirectBtnText: "Business Sign Up",
    vendorAuthHref: `${ROUTES.VENDOR.LOGIN}?authType=signup`,
    heroContent: {
      heading: "Welcome Back",
      highlight: "Welcome",
      para: "Sign in to continue planning your dream wedding.",
      btnText: "Sign In",
    },
    isLogin: false,
  },
};

function UserAuthContainer() {
  const { query } = useRouter();
  const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const [authFormVariant, setAuthFormVariant] = useState(() => {
    if (query?.authType === "signin") {
      return authFormVariantEnum.LOGIN_FORM;
    }
    if (query?.authType === "signup") {
      return authFormVariantEnum.SIGNUP_FORM;
    }
    return authFormVariantEnum.LOGIN_FORM;
  });

  const toggleAuthFormVariant = () => {
    if (authFormVariant === authFormVariantEnum.LOGIN_FORM) {
      setAuthFormVariant(authFormVariantEnum.SIGNUP_FORM);
    } else if (authFormVariant === authFormVariantEnum.SIGNUP_FORM) {
      setAuthFormVariant(authFormVariantEnum.LOGIN_FORM);
    }
  };

  const renderOverlay = () => (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      height="100%"
      css={styles.overlay}
      className="overlay"
    >
      <Box css={styles.blurBox}>
        <StyledText
          title={contentData[authFormVariant].heroContent?.heading}
          variant="h3"
          lineHeight={1}
          highlights={[
            {
              text: contentData[authFormVariant].heroContent?.highlight,
              props: {
                as: "span",
                variant: "h3",
              },
            },
          ]}
        />
        <StyledPara mt={1} mb={2}>
          {contentData[authFormVariant].heroContent.para}
        </StyledPara>
        <Button onClick={toggleAuthFormVariant} variant="contained">
          {contentData[authFormVariant].heroContent.btnText}
        </Button>
      </Box>
    </Stack>
  );

  const renderMobileForm = () => (
    <Box css={styles.container}>
      <Box css={styles.formWrapper}>
        {authFormVariant === authFormVariantEnum.LOGIN_FORM ? (
          <UserAuthForm authFormVariant={contentData.loginForm} />
        ) : (
          <UserAuthForm authFormVariant={contentData.signUpForm} />
        )}
      </Box>
      {renderOverlay()}
    </Box>
  );

  return (
    <SectionWrapper as="section" css={styles.wrapper}>
      <Container>
        {isMdUp ? (
          <Box
            css={styles.container}
            className={authFormVariant === authFormVariantEnum.LOGIN_FORM ? "" : "active"}
          >
            <Box css={styles.formWrapper} className="login-form">
              <UserAuthForm authFormVariant={contentData.loginForm} />
            </Box>
            <Box css={styles.formWrapper} className="signin-form">
              <UserAuthForm authFormVariant={contentData.signUpForm} />
            </Box>
            {renderOverlay()}
          </Box>
        ) : (
          renderMobileForm()
        )}
      </Container>
    </SectionWrapper>
  );
}

export default UserAuthContainer;
