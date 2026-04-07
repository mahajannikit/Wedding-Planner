import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import nProgress from "nprogress";

import { Box, Button, IconButton, Stack, TextField } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { selectIsLoading } from "@src/store/slices/auth.slice";
import ErrorService from "@src/services/errorService";
import { styles } from "./loginAuthForm.styles";
import ForgetPasswordModal from "./ForgetPasswordModal";

function LoginAuthForm({
  handleFormValues,
  customTextFieldStyles = {},
  submitBtnText = "Sign In",
  user,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const isLoading = useSelector(selectIsLoading);
  const [isForgetPasswordModalOpen, setForgetPasswordModal] = useState(false);

  useEffect(() => {
    if (isLoading) {
      nProgress.start();
    } else {
      nProgress.done();
    }
  }, [isLoading]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().required("Username or email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: () => {},
  });

  const handleLoginFormSubmit = () => {
    // e.preventDefault();

    formik.setTouched(
      {
        email: true,
        password: true,
      },
      false
    );

    formik.validateForm().then(async (errors) => {
      if (formik.isValid && Object.keys(errors).length === 0) {
        handleFormValues(formik.values);
      } else {
        ErrorService.sendWarnMessage("Please full up the form correctly");
      }
    });
  };
  const handleForgetPasswordModal = () => {
    setForgetPasswordModal(!isForgetPasswordModalOpen);
  };
  return (
    <Box
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleLoginFormSubmit();
        }
      }}
    >
      {isForgetPasswordModalOpen && (
        <ForgetPasswordModal
          isOpen={isForgetPasswordModalOpen}
          handleClose={handleForgetPasswordModal}
          userType={user}
        />
      )}
      <TextField
        css={customTextFieldStyles}
        label="Email"
        variant="filled"
        fullWidth
        margin="normal"
        name="email"
        value={formik.values.email}
        onChange={(e) => {
          formik.setFieldValue("email", e.target.value.trim().toLowerCase());
        }}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />
      <TextField
        css={customTextFieldStyles}
        label="Password"
        autoComplete={false}
        variant="filled"
        fullWidth
        margin="normal"
        type={showPassword ? "text" : "password"}
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
        InputProps={{
          endAdornment: (
            <IconButton onClick={togglePasswordVisibility}>
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          ),
        }}
      />

      <Stack direction="row" justifyContent="space-between">
        <Button
          variant="text"
          size="small"
          css={styles.forgotPasswordBtn}
          onClick={handleForgetPasswordModal}
        >
          Forgot your password?
        </Button>
      </Stack>
      <Button variant="contained" fullWidth onClick={handleLoginFormSubmit} disabled={isLoading}>
        {submitBtnText}
      </Button>
    </Box>
  );
}

export default LoginAuthForm;
