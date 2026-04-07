import StyledModal from "@src/components/Admin/Modal/Modal";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, IconButton, InputAdornment, Grid } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";
import ErrorService from "@src/services/errorService";
import { useChangePassword } from "@src/services/api/users.service";
import { useSelector } from "react-redux";
import { selectUserData } from "@src/store/slices/auth.slice";
import Loading from "../Loading/Loading";

const validationSchema = Yup.object().shape({
  currentPassword: Yup.string().required("Current Password is required"),
  newPassword: Yup.string()
    .required("New Password is required")
    .min(8, "Password should be at least 8 characters long")
    .notOneOf(
      [Yup.ref("currentPassword"), null],
      "New Password cannot be the same as Current Password"
    ),
  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Confirm New Password is required"),
});

function ChangePasswordModal({ isOpen, handleModalClose }) {
  const { mutateAsync: changePassword, isPending: changePasswordLoading } = useChangePassword();
  const userData = useSelector(selectUserData);

  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmNewPassword: false,
  });

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema,
    onSubmit: () => {},
  });

  const handleClickShowPassword = (field) => {
    setShowPassword((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendErrorMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const payload = {
          currentPassword: formik.values.currentPassword,
          newPassword: formik.values.newPassword,
        };
        const data = await changePassword({
          id: userData._id,
          body: payload,
        });

        if (data && !changePasswordLoading) {
          formik.resetForm();
          handleModalClose();
        }
      }
    });
  };

  return (
    <StyledModal
      modalTitle="Change Password"
      open={isOpen}
      handleClose={() => {
        if (!changePasswordLoading) handleModalClose();
      }}
      hideCta
    >
      <Grid container spacing={2} p={1}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="currentPassword"
            name="currentPassword"
            label="Current Password"
            type={showPassword.currentPassword ? "text" : "password"}
            value={formik.values.currentPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.currentPassword && Boolean(formik.errors.currentPassword)}
            helperText={formik.touched.currentPassword && formik.errors.currentPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => handleClickShowPassword("currentPassword")} edge="end">
                    {showPassword.currentPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="newPassword"
            name="newPassword"
            label="New Password"
            type={showPassword.newPassword ? "text" : "password"}
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
            helperText={formik.touched.newPassword && formik.errors.newPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => handleClickShowPassword("newPassword")} edge="end">
                    {showPassword.newPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            id="confirmNewPassword"
            name="confirmNewPassword"
            label="Confirm New Password"
            type={showPassword.confirmNewPassword ? "text" : "password"}
            value={formik.values.confirmNewPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.confirmNewPassword && Boolean(formik.errors.confirmNewPassword)}
            helperText={formik.touched.confirmNewPassword && formik.errors.confirmNewPassword}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => handleClickShowPassword("confirmNewPassword")}
                    edge="end"
                  >
                    {showPassword.confirmNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            color="primary"
            variant="contained"
            fullWidth
            type="submit"
            onClick={handleSubmit}
          >
            Change Password
          </Button>
        </Grid>
      </Grid>
      <Loading isOpen={changePasswordLoading} />
    </StyledModal>
  );
}

export default ChangePasswordModal;
