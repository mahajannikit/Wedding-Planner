import { useRouter } from "next/router";
import { useState } from "react";
import { Box, Container, Stack, useMediaQuery } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { authFormVariantEnum } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";

import { styles } from "./vendorAuth.styles";
import VendorAuthContent from "./VendorAuthContent";
import VendorAuthForm from "./VendorAuthForm";
import VendorAuthMobile from "./VendorAuthMobile";

const contentData = {
  loginForm: {
    caption: "Enter Your Professional Arena",
    title: "Log In To <br/> Connect, Create And Captivate",
    highlight: "Log In",
    formTitle: "Login to your account",
    redirectAuthText: "Don't have a account?",
    redirectAuthBtnText: "Sign Up",
    vendorRedirectText: "Are you a looking for a vendor?",
    vendorRedirectBtnText: "Customer Sign In",
    vendorAuthHref: `${ROUTES.HOME.LOGIN}?authType=signin`,
    heroContent: {
      heading: "Your Success, Our Commitment",
      para: "Join us as we redefine wedding planning, making it more accessible, delightful, and seamless for both vendors and couples. Let's embark on this journey together. Sign in to your vendor account or register to become a part of our vibrant community.",
    },
    isLogin: true,
  },
  signUpForm: {
    caption: "Launch Your Vendor Voyage",
    title: "Business Sign Up <br/> To Unlock A Universe Of Possibilities",
    highlight: "Sign Up",
    formTitle: "Create account",
    redirectAuthText: "Already have a account?",
    redirectAuthBtnText: "Sign In",
    vendorRedirectText: "Planning to connect a vendor?",
    vendorRedirectBtnText: "Customer Sign Up",
    vendorAuthHref: `${ROUTES.HOME.LOGIN}?authType=signup`,
    heroContent: {
      heading: "Your Success, Our Commitment",
      para: "Join us as we redefine wedding planning, making it more accessible, delightful, and seamless for both vendors and couples. Let's embark on this journey together. Sign in to your vendor account or register to become a part of our vibrant community.",
    },
    isLogin: false,
  },
};

function VendorAuthContainer() {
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

  return (
    <SectionWrapper css={styles.wrapper}>
      <Container>
        <Box
          css={styles.container}
          className={authFormVariant === authFormVariantEnum.LOGIN_FORM ? "" : "active"}
        >
          {isMdUp ? (
            <>
              {" "}
              <Stack direction="column" css={styles.contentWrapper} className="overlay">
                <VendorAuthContent
                  authFormData={contentData[authFormVariant]}
                  toggleAuthFormVariant={toggleAuthFormVariant}
                />
              </Stack>
              <Stack
                className="login-form"
                css={styles.formWrapper}
                direction="column"
                alignItems="center"
                justifyContent="center"
              >
                <VendorAuthForm authFormData={contentData.loginForm} />
              </Stack>
              <Stack
                className="signin-form"
                css={styles.formWrapper}
                direction="column"
                alignItems="center"
                justifyContent="center"
              >
                <VendorAuthForm authFormData={contentData.signUpForm} />
              </Stack>
            </>
          ) : (
            <VendorAuthMobile
              authFormVariant={authFormVariant}
              contentData={contentData}
              authFormData={contentData[authFormVariant]}
              toggleAuthFormVariant={toggleAuthFormVariant}
            />
          )}
        </Box>
      </Container>
    </SectionWrapper>
  );
}

export default VendorAuthContainer;
