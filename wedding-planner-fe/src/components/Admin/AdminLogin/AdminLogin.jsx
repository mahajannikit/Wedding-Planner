import React, { useState } from "react";
import NextLink from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Box, Typography, Grid, Stack, TextField, IconButton, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { ROUTES } from "@src/lib/constants/routes";
import { loginThunk } from "@src/store/thunk/auth.thunk";
import styles from "./adminLogin.styles";

function AdminLogin() {
  const dispatch = useDispatch();
  const router = useRouter();
  const secretKey = router.query?.secretKey;

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      submit: null,
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Must be a valid email").max(255).required("Email is required"),
      password: Yup.string().max(255).required("Password is required"),
    }),
    onSubmit: async (values, helpers) => {
      try {
        await dispatch(loginThunk({ ...values, endpoint: "adminLogin" })).unwrap();
        const adminIndex = secretKey ? `/sysopdmin/${secretKey}` : ROUTES.ADMIN.INDEX;
        router.push(adminIndex);
      } catch (err) {
        helpers.setStatus({ success: false });
        helpers.setErrors({ submit: err.message });
        helpers.setSubmitting(false);
      }
    },
  });
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => setShowPassword((show) => !show);

  return (
    <Box component="main" css={styles.main}>
      <Grid container css={styles.gridContainer}>
        <Grid xs={12} lg={6} css={styles.gridItemLeft}>
          <Box css={styles.header} component="header">
            <Stack component={NextLink} href="/">
              <img src="/assets/images/logo/logo.png" alt="logo" />
            </Stack>
          </Box>
          <Box css={styles.loginFormContainer}>
            <Box css={styles.loginForm}>
              <div>
                <Box mb={3}>
                  <Typography variant="h4">Admin Login</Typography>
                </Box>
                <form noValidate onSubmit={formik.handleSubmit}>
                  <Stack spacing={3}>
                    <TextField
                      error={!!(formik.touched.email && formik.errors.email)}
                      fullWidth
                      helperText={formik.touched.email && formik.errors.email}
                      label="Email Address"
                      name="email"
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      type="email"
                      value={formik.values.email}
                    />

                    <TextField
                      label="Password"
                      variant="filled"
                      autoComplete={false}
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
                  </Stack>
                  {formik.errors.submit && (
                    <Typography color="error" sx={{ mt: 3 }} variant="body2">
                      {formik.errors.submit}
                    </Typography>
                  )}
                  <Button fullWidth size="large" sx={{ mt: 3 }} type="submit" variant="contained">
                    Continue
                  </Button>
                </form>
              </div>
            </Box>
          </Box>
        </Grid>
        <Grid xs={12} lg={6} css={styles.gridItemRight}>
          <Box p={3} zIndex={100}>
            <Typography align="center" color="inherit" variant="h3">
              Welcome to <span>Wedding Planner</span>
            </Typography>
            <Typography align="center" variant="p3">
              A professional way to choose your wedding venue, services, and more.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default AdminLogin;
