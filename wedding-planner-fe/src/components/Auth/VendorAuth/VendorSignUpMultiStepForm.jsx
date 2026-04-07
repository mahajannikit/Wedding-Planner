/* eslint-disable indent */
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { useFormik } from "formik";
import {
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Autocomplete,
  Stepper,
  Step,
  StepLabel,
  Stack,
  IconButton,
  MenuItem,
  Typography,
} from "@mui/material";
import * as Yup from "yup";
import {
  Category,
  Email,
  LocationOn,
  Lock,
  Person,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { generateRandomKey } from "@src/utils/generate.utils";
import ErrorService from "@src/services/errorService";

import { capitalize } from "@src/utils/commonFn";
import { styles } from "./vendorAuth.styles";
import VendorTermsAndConditionModal from "./VendorTermsAndConditionsModal";

// Mock data for categories, states, and cities for demonstration

const stepIcons = [
  <Person key={generateRandomKey()} />,
  <Email key={generateRandomKey()} />,
  <Category key={generateRandomKey()} />,
  <LocationOn key={generateRandomKey()} />,
  <Lock key={generateRandomKey()} />,
];
// Validation schemas for each step
const formValidationSchema = [
  Yup.object({
    businessName: Yup.string().required("Business name is required"),
  }),
  Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    number: Yup.string()
      .required("Number is required")
      .matches(/^[6-9]\d{9}$/, "Invalid phone number"),
  }),
  // Adjusted for demonstration; include actual logic for validating categories and subcategories
  Yup.object({
    category: Yup.string().required("Category is required"),
    subCategory: Yup.array().of(Yup.string()).min(1, "At least one subcategory is required"),
  }),
  Yup.object({
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
  }),
  Yup.object({
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password is too short - should be 8 chars minimum."),
    confirmPassword: Yup.string().oneOf([Yup.ref("password"), null], "Passwords must match"),
    terms: Yup.bool().oneOf([true], "You must accept the terms & conditions"),
  }),
];

function VendorSignUpMultiStepForm({ handleFormValues }) {
  const siteGlobals = useSelector(selectSiteGlobals);
  const [termsModal, setTermsModal] = useState(false);
  const { categories, states } = useMemo(
    () => ({
      categories: siteGlobals?.vendorCategories?.map((item) => ({
        label: item.categoryName,
        id: item._id,
      })),
      states: siteGlobals?.states?.map((item) => ({
        label: item.name,
        id: item._id,
      })),
    }),
    [siteGlobals?.states, siteGlobals?.vendorCategories]
  );

  const subCategories = useMemo(() => {
    const temp = {};
    siteGlobals?.vendorCategories?.forEach((item) => {
      temp[item._id] = item?.subCategory?.map((subCat) => ({
        label: subCat.subCategoryName,
        id: subCat._id,
      }));
    });
    return temp;
  }, [siteGlobals?.vendorCategories]);

  const cities = useMemo(() => {
    const temp = {};
    siteGlobals?.states?.forEach((item) => {
      temp[item._id] = item?.cityData?.map((city) => ({
        label: city.name,
        id: city._id,
      }));
    });
    return temp;
  }, [siteGlobals?.states]);

  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const formik = useFormik({
    initialValues: {
      businessName: "",
      email: "",
      number: "",
      category: "",
      subCategory: [],
      state: "",
      city: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validationSchema: formValidationSchema[step],
    onSubmit: () => {},
  });

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(() => {
      // Check if there are errors in the form and if the terms are accepted
      if (Object.keys(formik.errors).length !== 0) {
        if (!formik.values.terms) {
          ErrorService.sendWarnMessage("You must accept the terms and conditions.");
        } else {
          ErrorService.sendWarnMessage("Please fill up the form correctly");
        }
      } else if (Object.keys(formik.errors).length === 0 && formik.values.terms) {
        handleFormValues(formik.values);
      }
      // If there are errors, Formik's validation will handle them
    });
  };

  const handleNext = () => {
    if (step === 0) {
      formik.setTouched({
        businessName: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (step < 4) setStep(step + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
    if (step === 1) {
      formik.setTouched({
        email: true,
        number: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (step < 4) setStep(step + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
    if (step === 2) {
      formik.setTouched({
        category: true,
        subCategory: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (step < 4) setStep(step + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
    if (step === 3) {
      formik.setTouched({
        state: true,
        city: true,
      });
      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          if (step < 4) setStep(step + 1);
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };
  const handleTermsModal = () => {
    setTermsModal(!termsModal);
  };
  const renderStepFields = () => {
    switch (step) {
      case 0:
        return (
          <TextField
            fullWidth
            id="businessName"
            name="businessName"
            label="Enter Business Name"
            value={formik.values.businessName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} // Handle onBlur for touch feedback
            error={formik.touched.businessName && Boolean(formik.errors.businessName)}
            helperText={formik.touched.businessName && formik.errors.businessName}
            margin="normal"
            css={styles.textField}
          />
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
              css={styles.textField}
            />
            <Stack direction="column" spacing={2}>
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
                type="string"
                value={formik.values.number}
                onChange={(e) => {
                  if (e.target.value.length <= 10) {
                    formik.setFieldValue("number", e.target.value);
                  }
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.number && Boolean(formik.errors.number)}
                helperText={formik.touched.number && formik.errors.number}
                margin="normal"
                css={styles.textField}
              />
            </Stack>
          </>
        );
      case 2:
        return (
          <>
            <Autocomplete
              options={categories}
              getOptionLabel={(option) => capitalize(option.label)}
              onChange={(event, value) => {
                // Set the form value to the id of the selected category
                formik.setFieldValue("category", value ? value.id : "");
              }}
              // Find the category object that matches the formik.values.category id
              value={categories.find((category) => category.id === formik.values.category) || null}
              onBlur={() => formik.setFieldTouched("category", true)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  id="category"
                  name="category"
                  label="Select Category"
                  error={formik.touched.category && Boolean(formik.errors.category)}
                  helperText={formik.touched.category && formik.errors.category}
                  margin="normal"
                  css={styles.textField}
                />
              )}
            />
            <Autocomplete
              multiple
              options={subCategories[formik.values.category] || []}
              getOptionLabel={(option) => capitalize(option.label)}
              onChange={(event, value) => {
                formik.setFieldValue(
                  "subCategory",
                  value.map((item) => item.id)
                );
              }}
              value={(subCategories[formik.values.category] || []).filter((sc) =>
                formik.values.subCategory.includes(sc.id)
              )}
              onBlur={() => formik.setFieldTouched("subCategory", true)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  id="subCategory"
                  name="subCategory"
                  label="Select SubCategory"
                  error={formik.touched.subCategory && Boolean(formik.errors.subCategory)}
                  helperText={formik.touched.subCategory && formik.errors.subCategory}
                  margin="normal"
                  css={styles.textField}
                />
              )}
              isOptionEqualToValue={(option, value) => option.id === value.id}
            />
          </>
        );
      case 3:
        return (
          <>
            <Autocomplete
              options={states} // Your states data array
              getOptionLabel={(option) => capitalize(option.label)}
              onChange={(event, value) => {
                formik.setFieldValue("state", value ? value.id : "");
              }}
              onBlur={() => formik.setFieldTouched("state", true)}
              value={states.find((state) => state.id === formik.values.state) || null}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  id="state"
                  name="state"
                  label="Enter State"
                  error={formik.touched.state && Boolean(formik.errors.state)}
                  helperText={formik.touched.state && formik.errors.state}
                  margin="normal"
                  css={styles.textField}
                />
              )}
            />
            <Autocomplete
              options={cities[formik.values.state] || []} // Your cities data array, filtered based on selected state if necessary
              getOptionLabel={(option) => capitalize(option.label)}
              onChange={(event, value) => {
                formik.setFieldValue("city", value ? value.id : "");
              }}
              onBlur={() => formik.setFieldTouched("city", true)}
              value={
                (cities[formik.values.state] || []).find(
                  (city) => city.id === formik.values.city
                ) || null
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  id="city"
                  name="city"
                  label="Enter City"
                  error={formik.touched.city && Boolean(formik.errors.city)}
                  helperText={formik.touched.city && formik.errors.city}
                  margin="normal"
                  css={styles.textField}
                />
              )}
            />
          </>
        );
      case 4:
        return (
          <>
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
            <FormControlLabel
              css={styles.label}
              control={
                <Checkbox
                  id="terms"
                  name="terms"
                  checked={formik.values.terms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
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
        return null;
    }
  };

  return (
    <>
      {termsModal && (
        <VendorTermsAndConditionModal isOpen={termsModal} handleClose={handleTermsModal} />
      )}
      <Stepper activeStep={step} alternativeLabel>
        {stepIcons.map((label, index) => (
          <Step key={generateRandomKey(label)} css={styles.stepWrapper}>
            <StepLabel
              icon={stepIcons[index]}
              css={styles.stepLabel}
              className={step === index ? "active" : ""}
              // onClick={() => setStep(index)} //They don't want stepper icon to be clickable
            />
          </Step>
        ))}
      </Stepper>
      {renderStepFields()}
      <Stack direction="row" justifyContent={step === 0 ? "flex-end" : "space-between"}>
        {step !== 0 && (
          <Button size="small" variant="outlined" onClick={handleBack}>
            Prev
          </Button>
        )}
        {step < 4 ? (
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

export default VendorSignUpMultiStepForm;
