import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, Grid } from "@mui/material";
import { useCareerFormQuery } from "@src/services/api/users.service";
import ErrorService from "@src/services/errorService";
import UploadBox from "../../Admin/Common/UploadBox/UploadBox";

const careerFormSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  number: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Invalid phone number")
    .required("Phone number is required"),
  message: Yup.string().required("Message is required"),
  resume: Yup.mixed()
    .required("Resume is required")
    .test(
      "fileType",
      "Unsupported file format. Only .doc, .docx, or .pdf files are allowed.",
      (value) => {
        if (!value) return false; // If file is required but not present, show error
        return [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(value.type);
      }
    ),
});

function CareerForm() {
  const { mutateAsync: raiseQuery, isLoading: raiseQueryLoading } = useCareerFormQuery();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      number: "",
      message: "",
      resume: null,
    },
    validationSchema: careerFormSchema,
    onSubmit: async (values, { resetForm }) => {
      const payload = {
        queryType: "career",
        queryData: {
          message: values.message,
          resume: values.resume,
        },
        userInfo: {
          userName: values.name, // Matches with backend
          email: values.email, // Matches with backend
          phoneNumber: values.number, // Matches with backend
        },
      };

      try {
        const data = await raiseQuery(payload);
        if (data) {
          ErrorService.sendOkMessage("Career form submitted successfully");
          resetForm();
        }
      } catch (error) {
        ErrorService.sendErrorMessage("Submission failed. Please try again.");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            name="name"
            label="Name"
            fullWidth
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && !!formik.errors.name}
            helperText={formik.touched.name && formik.errors.name}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            name="email"
            label="Email"
            fullWidth
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && !!formik.errors.email}
            helperText={formik.touched.email && formik.errors.email}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            name="number"
            label="Phone"
            fullWidth
            value={formik.values.number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.number && !!formik.errors.number}
            helperText={formik.touched.number && formik.errors.number}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            name="message"
            label="Message"
            fullWidth
            multiline
            rows={2}
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.message && !!formik.errors.message}
            helperText={formik.touched.message && formik.errors.message}
          />
        </Grid>
        <Grid item xs={12}>
          <UploadBox
            inputName="resume"
            fileData={formik.values.resume}
            handleBannerChange={(event) => {
              const file = event.target.files[0];
              if (file) {
                formik.setFieldValue("resume", file);
              } else {
                formik.setFieldError("resume", "Please upload a valid file.");
              }
            }}
            title="Click to upload resume"
            recommendedSize="Supported formats: .doc, .docx, .pdf"
            error={formik.touched.resume && formik.errors.resume}
            fileType=".doc,.docx,.pdf" // Allow only doc, docx, and pdf files
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary" disabled={raiseQueryLoading}>
            {raiseQueryLoading ? "Submitting..." : "Submit"}
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default CareerForm;
