import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import Link from "next/link";
import { Stack, Typography } from "@mui/material";

import StyledText from "@src/components/Global/Mui/StyledText";
import { loginThunk, signUpThunk } from "@src/store/thunk/auth.thunk";
import { userType } from "@src/lib/constants/auth.constants";
import { useState } from "react";
import Loading from "@src/components/Global/Loading/Loading";

import { styles } from "./vendorAuth.styles";
import LoginAuthForm from "../Common/LoginAuthForm";
import VendorSignUpMultiStepForm from "./VendorSignUpMultiStepForm";

function VendorAuthForm({ authFormData }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const handleFormSubmit = async (values) => {
    setLoading(true);
    try {
      if (authFormData.isLogin) {
        await dispatch(loginThunk({ ...values, endpoint: "vendorLogin" })).unwrap();
        setLoading(false);

        router.push("/vendor-panel/personal-info");
      } else {
        await dispatch(signUpThunk({ ...values, endpoint: "vendorSignup" })).unwrap();
        setLoading(false);

        router.push("/vendor-panel/personal-info");
      }
      setLoading(false);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <Stack direction="column" css={styles.formContainer} spacing={2}>
      <StyledText
        title={authFormData.formTitle}
        variant="p5"
        textAlign="center"
        fontWeight="500"
        highlights={[
          {
            text: "login",
            props: {
              as: "span",
              variant: "p5",
            },
          },
        ]}
      />
      {authFormData.isLogin ? (
        <LoginAuthForm
          handleFormValues={handleFormSubmit}
          submitBtnText="Log In"
          customTextFieldStyles={styles.textField}
          customLabelStyles={styles.label}
          user={userType.VENDOR}
        />
      ) : (
        <VendorSignUpMultiStepForm handleFormValues={handleFormSubmit} />
      )}

      <Stack direction="column" alignItems="center" justifyContent="center" spacing={1} pt={2}>
        <Typography variant="p5" textAlign="center">
          {authFormData.vendorRedirectText}
        </Typography>
        <Link css={styles.redirectLink} component="a" href={authFormData.vendorAuthHref}>
          {authFormData.vendorRedirectBtnText}
        </Link>
      </Stack>
      <Loading isOpen={loading} />
    </Stack>
  );
}

export default VendorAuthForm;
