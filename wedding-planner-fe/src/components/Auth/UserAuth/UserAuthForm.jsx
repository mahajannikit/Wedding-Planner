import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { loginThunk, signUpThunk } from "@src/store/thunk/auth.thunk";
import { Divider, Stack, Typography } from "@mui/material";
import StyledText from "@src/components/Global/Mui/StyledText";
import { userType } from "@src/lib/constants/auth.constants";

import Loading from "@src/components/Global/Loading/Loading";
import { useState } from "react";
import { styles } from "./userAuth.styles";
import SignUpMultiStepForm from "./UserSignUpMultiStepForm";
import LoginAuthForm from "../Common/LoginAuthForm";

function UserAuthForm({ authFormVariant }) {
  const [loading, setLoading] = useState(false);
  // const isMdUp = useMediaQuery((theme) => theme.breakpoints.up("md"));
  const dispatch = useDispatch();
  const router = useRouter();
  const handleFormSubmit = async (values) => {
    setLoading(true);

    try {
      if (authFormVariant.isLogin) {
        await dispatch(loginThunk(values)).unwrap();
        setLoading(false);
        router.push("/");
      } else {
        await dispatch(signUpThunk({ ...values, endpoint: "userSignup" })).unwrap();
        setLoading(false);
        router.push("/");
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <Stack flex={1} direction="column" css={styles.headingWrapper}>
      <StyledText
        title={authFormVariant.title}
        variant="h2"
        lineHeight={1}
        textAlign="center"
        highlights={[
          {
            text: authFormVariant.highlight,
            props: {
              as: "span",
              variant: "h2",
            },
          },
        ]}
      />
      <Stack direction="column" mt={3} spacing={2}>
        {/* <Button
          size={isMdUp ? "medium" : "small"}
          variant="outlined"
          fullWidth
          css={styles.googleLoginBtn}
        >
          <img src="/assets/svg/social/google.svg" alt="" />
          {authFormVariant.googleLoginText}
        </Button> */}
        <Divider>
          <Typography variant="p6">OR</Typography>
        </Divider>
        {authFormVariant.isLogin ? (
          <LoginAuthForm handleFormValues={handleFormSubmit} user={userType.CUSTOMER} />
        ) : (
          <SignUpMultiStepForm handleSignUpFormSubmit={handleFormSubmit} />
        )}
        <Stack direction="row" alignItems="center" justifyContent="center" spacing={1} pt={2}>
          <Typography variant="p5">{authFormVariant.vendorRedirectText}</Typography>
          <Link css={styles.redirectLink} component="a" href={authFormVariant.vendorAuthHref}>
            {authFormVariant.vendorRedirectBtnText}
          </Link>
        </Stack>
      </Stack>
      <Loading isOpen={loading} />
    </Stack>
  );
}

export default UserAuthForm;
