import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, Grid } from "@mui/material";
import { useSupportQuery } from "@src/services/api/query.service";
import ErrorService from "@src/services/errorService";

const contactUsSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  email: Yup.string().email("Invalid email").required("email is required"),
  number: Yup.string().matches(/^[6-9]\d{9}$/, "Invalid phone number"),
  message: Yup.string().required("message is required"),
});

const careerFormSchema = Yup.object().shape({
  name: Yup.string().required("name is required"),
  email: Yup.string().email("Invalid email").required("email is required"),
  number: Yup.string().matches(/^[6-9]\d{9}$/, "Invalid phone number"),
  skills: Yup.string().required("skills is required"),
  resume: Yup.mixed().required("resume is required"),
  aboutYourself: Yup.string().required("please enter something about your self"),
});

function ContactUsForm({ forCareer }) {
  const { mutateAsync: raiseQuery, isPending: raiseQueryLoading } = useSupportQuery();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      number: "",
      message: "",
      skills: "",
      resume: null,
      aboutYourself: "",
    },
    validationSchema: forCareer ? careerFormSchema : contactUsSchema,
    onSubmit: () => {},
  });

  const submitForm = async (event) => {
    event.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendErrorMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        // perform api action
        const payload = {
          queryType: "support",
          queryData: {
            message: formik.values.message,
          },
          userInfo: {
            userName: formik.values.name,
            email: formik.values.email,
            phoneNumber: `${formik.values.number}`,
          },
        };
        const data = await raiseQuery(payload);
        if (data && !raiseQueryLoading) {
          formik.resetForm();
        }
      }
    });
  };

  return (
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
          type="number"
          name="number"
          label="Number"
          fullWidth
          value={formik.values.number}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.number && !!formik.errors.number}
          helperText={formik.touched.number && formik.errors.number}
        />
      </Grid>
      {!forCareer && (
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
      )}
      {forCareer && (
        <>
          <Grid item xs={12}>
            <TextField
              name="skills"
              label="Skills"
              fullWidth
              value={formik.values.skills}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.skills && !!formik.errors.skills}
              helperText={formik.touched.skills && formik.errors.skills}
            />
          </Grid>
          <Grid item xs={12}>
            <input
              id="resume"
              name="resume"
              type="file"
              onChange={(event) => {
                formik.setFieldValue("resume", event.currentTarget.files[0]);
              }}
            />
            {formik.touched.resume && formik.errors.resume && (
              <div style={{ color: "red", marginTop: "5px" }}>{formik.errors.resume}</div>
            )}
          </Grid>
          <Grid item xs={12}>
            <TextField
              name="aboutYourself"
              label="Write About Yourself"
              fullWidth
              multiline
              rows={4}
              value={formik.values.aboutYourself}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.aboutYourself && !!formik.errors.aboutYourself}
              helperText={formik.touched.aboutYourself && formik.errors.aboutYourself}
            />
          </Grid>
        </>
      )}
      <Grid item xs={12}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          onClick={submitForm}
          disabled={raiseQueryLoading}
        >
          Submit
        </Button>
      </Grid>
    </Grid>
  );
}

export default ContactUsForm;
