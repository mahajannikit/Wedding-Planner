/* eslint-disable indent */
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Step,
  Stepper,
  StepLabel,
  FormControlLabel,
  Checkbox,
  IconButton,
  Stack,
  MenuItem,
  Typography,
} from "@mui/material";
import { Visibility, VisibilityOff, Person, Email, Lock } from "@mui/icons-material";
import { generateRandomKey } from "@src/utils/generate.utils";
import ErrorService from "@src/services/errorService";
import { styles } from "./userAuth.styles";
import UserTermsAndConditionModal from "./UserTermsAndConditionsModal";

const stepIcons = [
  <Person key={generateRandomKey} />,
  <Email key={generateRandomKey} />,
  <Lock key={generateRandomKey} />,
];

const emailRegex =
  /^(([^<>()\\[\]\\.,;:\s@"]+(\.[^<>()\\[\]\\.,;:\s@"]+)*)|(".+"))@(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,})$/;

const phoneNumberRegex = /^[6-9]\d{9}$/;

const validationSchemas = [
  Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
  }),
  Yup.object({
    email: Yup.string().matches(emailRegex, "Invalid email").required("Email is required"),
    number: Yup.string()
      .matches(phoneNumberRegex, "Invalid phone number")
      .required("Phone number is required"),
  }),
  Yup.object({
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm password is required"),
    terms: Yup.bool().oneOf([true], "You must accept the terms & conditions"),
  }),
];

function SignUpMultiStepForm({ handleSignUpFormSubmit }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [termsModal, setTermsModal] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      number: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validationSchema: validationSchemas[currentStep],
    onSubmit: () => {},
  });

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(() => {
      // Check if there are errors in the form and if the terms are accepted
      if (Object.keys(formik.errors).length !== 0 && !formik.values.terms) {
        // eslint-disable-next-line no-alert
        alert("You must accept the terms and conditions.");
      } else if (Object.keys(formik.errors).length === 0 && formik.values.terms) {
        handleSignUpFormSubmit(formik.values);
      }
      // If there are errors, Formik's validation will handle them
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleTermsModal = () => {
    setTermsModal(!termsModal);
  };
  const handleNext = () => {
    if (currentStep === 0) {
      formik.setTouched({
        firstName: true,
        lastName: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (currentStep < 2) setCurrentStep(currentStep + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
    if (currentStep === 1) {
      formik.setTouched({
        email: true,
        number: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (currentStep < 2) setCurrentStep(currentStep + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
  };

  const handleBack = () => {
    formik.setErrors([]);
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const stepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              fullWidth
              id="firstName"
              name="firstName"
              label="First Name"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.firstName && Boolean(formik.errors.firstName)}
              helperText={formik.touched.firstName && formik.errors.firstName}
              margin="normal"
            />
            <TextField
              fullWidth
              id="lastName"
              name="lastName"
              label="Last Name"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.lastName && Boolean(formik.errors.lastName)}
              helperText={formik.touched.lastName && formik.errors.lastName}
              margin="normal"
            />
          </>
        );
      case 1:
        return (
          <>
            <TextField
              fullWidth
              id="email"
              name="email"
              label="Enter Email"
              type="email"
              value={formik.values.email}
              onChange={(e) => {
                formik.setFieldValue("email", e.target.value.trim().toLowerCase());
              }}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              margin="normal"
            />

            <Stack direction="row" spacing={1}>
              <TextField
                sx={{ flex: 0.5 }}
                disabled
                value="+91"
                fullWidth
                select
                margin="normal"
                label="Country Code"
              >
                <MenuItem value="+91">India (+91)</MenuItem>
              </TextField>
              <TextField
                sx={{ flex: 1 }}
                id="number"
                name="number"
                label="Enter Number"
                type="text"
                value={formik.values.number}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.number && Boolean(formik.errors.number)}
                helperText={formik.touched.number && formik.errors.number}
                margin="normal"
              />
            </Stack>
          </>
        );
      case 2:
        return (
          <>
            <TextField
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
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                ),
              }}
            />
            <TextField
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
            <FormControlLabel
              // sx={{ ml: 0.5 }}
              css={styles.label}
              control={
                <Checkbox
                  id="terms"
                  name="terms"
                  checked={formik.values.terms}
                  onChange={formik.handleChange}
                />
              }
              label={
                <Typography component="span">
                  I agree to the{" "}
                  <Typography
                    component="a"
                    css={styles.termsAndCondition}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      handleTermsModal();
                    }}
                  >
                    terms and conditions.
                  </Typography>
                </Typography>
              }
            />
          </>
        );
      default:
        return "Unknown step";
    }
  };

  return (
    <>
      {termsModal && (
        <UserTermsAndConditionModal isOpen={termsModal} handleClose={handleTermsModal} />
      )}
      <Stepper activeStep={currentStep} alternativeLabel>
        {["Personal Info", "Contact Info", "Security"].map((label, index) => (
          <Step key={label} css={styles.stepWrapper}>
            <StepLabel
              icon={stepIcons[index]}
              css={styles.stepLabel}
              className={currentStep === index ? "active" : ""}
              // onClick={() => setCurrentStep(index)}
            />
          </Step>
        ))}
      </Stepper>
      {stepContent(currentStep)}
      <Stack direction="row" justifyContent={currentStep === 0 ? "flex-end" : "space-between"}>
        {currentStep !== 0 && (
          <Button size="small" variant="outlined" onClick={handleBack}>
            Prev
          </Button>
        )}
        {currentStep < 2 ? (
          <Button variant="contained" color="primary" onClick={handleNext}>
            Next
          </Button>
        ) : (
          <Button type="submit" variant="contained" color="primary" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Stack>
    </>
  );
}

export default SignUpMultiStepForm;
