import { Button, Container, IconButton, Paper, Stack, TextField, Typography } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { useRouter } from "next/router";
import { useResetPassword, useResetPasswordVerification } from "@src/services/api/auth.service";
import * as Yup from "yup";

import StyledPara from "@src/components/Global/Mui/StyledPara";
import Loading from "@src/components/Global/Loading/Loading";
import { useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import ErrorService from "@src/services/errorService";
import { styles } from "./loginAuthForm.styles";
import ForgetPasswordModal from "./ForgetPasswordModal";

export default function ResetPassword() {
  const router = useRouter();
  const { token, userType } = router.query;
  const [showPassword, setShowPassword] = useState(false);

  const [isForgetPasswordModalOpen, setForgetPasswordModal] = useState(false);
  const { mutateAsync: resetPassword, isPending: isLoading } = useResetPassword();
  const { data: emailVerifyData, isFetching: emailVerifyDataLoading } =
    useResetPasswordVerification({ verificationToken: token, user: userType });

  const handleForgetPasswordModal = () => {
    setForgetPasswordModal(!isForgetPasswordModalOpen);
  };
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .required("Password is required")
        .min(8, "Password is too short - should be 8 chars minimum."),
      confirmPassword: Yup.string().oneOf([Yup.ref("password"), null], "Passwords must match"),
    }),
    onSubmit: () => {},
  });
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleResetPassword = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const data = await resetPassword({
          password: formik.values.confirmPassword,
          _id: emailVerifyData._id,
          user: userType,
        });
        if (!isLoading && data) {
          router.push("/login");
        }
      }
    });
  };
  return (
    <SectionWrapper>
      <Container css={styles.resetPasswordContainer}>
        {emailVerifyData ? (
          <Paper css={styles.resetPasswordPaper}>
            <Stack spacing={2} justifyContent="center" alignItems="center">
              <Typography variant="h3" textAlign="center" color="primary">
                Reset Your Password
              </Typography>
              <TextField
                css={styles.textField}
                fullWidth
                id="password"
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
                margin="normal"
                InputProps={{
                  endAdornment: (
                    <IconButton onClick={togglePasswordVisibility}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  ),
                }}
              />
              <TextField
                css={styles.textField}
                fullWidth
                id="confirmPassword"
                name="confirmPassword"
                label="Confirm Password"
                type={showPassword ? "text" : "password"}
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                margin="normal"
                InputProps={{
                  endAdornment: (
                    <IconButton onClick={togglePasswordVisibility}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  ),
                }}
              />
              <Button
                variant="contained"
                size="small"
                onClick={handleResetPassword}
                disabled={isLoading}
              >
                Reset Password
              </Button>
            </Stack>
          </Paper>
        ) : (
          <Stack spacing={2}>
            <StyledPara color="primary">There is some issue in verifying your token</StyledPara>
            <Button variant="text" onClick={handleForgetPasswordModal}>
              Resend Password Reset Mail
            </Button>
          </Stack>
        )}
        <Loading open={emailVerifyDataLoading} />
        {isForgetPasswordModalOpen && (
          <ForgetPasswordModal
            isOpen={isForgetPasswordModalOpen}
            handleClose={handleForgetPasswordModal}
            userType={userType}
          />
        )}
      </Container>
    </SectionWrapper>
  );
}
