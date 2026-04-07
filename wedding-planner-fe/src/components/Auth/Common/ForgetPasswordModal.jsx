import { Button, Stack, TextField } from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import * as Yup from "yup";
import { useFormik } from "formik";
import ErrorService from "@src/services/errorService";
import { useForgetPassword } from "@src/services/api/auth.service";

export default function ForgetPasswordModal({ isOpen, handleClose, userType }) {
  const { mutateAsync: sendForgetPasswordMail, isPending: isLoading } = useForgetPassword();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().required("email is required").email(),
    }),
    onSubmit: () => {},
  });

  const handleFormSubmit = () => {
    // event.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const data = await sendForgetPasswordMail({
          body: {
            email: formik.values.email,
          },
          USER_TYPE: userType,
        });
        if (data) {
          handleClose();
        }
      }
    });
  };
  return (
    <StyledModal hideCta modalTitle="Forgot Your Password?" open={isOpen} handleClose={handleClose}>
      <Stack
        direction="column"
        spacing={2}
        p={1}
        onKeyUp={(e) => {
          if (e.key === "Enter") {
            handleFormSubmit();
          }
        }}
      >
        <TextField
          name="email"
          label="Enter your registered email"
          value={formik.values.email}
          onChange={(e) => {
            formik.setFieldValue("email", e.target.value.trim().toLowerCase());
          }}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />
        <Button variant="contained" size="small" onClick={handleFormSubmit} disabled={isLoading}>
          Send Email
        </Button>
      </Stack>
    </StyledModal>
  );
}
