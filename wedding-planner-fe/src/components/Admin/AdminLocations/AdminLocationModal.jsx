import * as Yup from "yup";
import { useFormik } from "formik";
import { Autocomplete, Checkbox, FormControlLabel, Stack, TextField } from "@mui/material";
import Loading from "@src/components/Global/Loading/Loading";
import ErrorService from "@src/services/errorService";

import { capitalize } from "@src/utils/commonFn";
import StyledModal from "../Modal/Modal";
import UploadBox from "../Common/UploadBox/UploadBox";

// Validation schema
const validationSchema = Yup.object({
  name: Yup.string().required("State name is required"),
  abbreviation: Yup.string()
    .matches(/^[a-z]{2}$/i, "Must be exactly 2 characters")
    .required("State abbreviation is required"),
  //   image: Yup.mixed().required("An image is required"),
});

const addCityValidationSchema = Yup.object({
  state: Yup.object()
    .shape({
      name: Yup.string().required("State is required"),
      id: Yup.string(),
    })
    .nullable()
    .required("State is required"),
  name: Yup.string().required("City name is required"),
  isMetroCity: Yup.boolean(),
});

function AdminLocationModal({
  states,
  initialData = {},
  modalTitle,
  isOpen,
  handleClose,
  submitDataToParentHandler,
  isLoading,
  forCity,
  hideImageUpload,
}) {
  const formik = useFormik({
    initialValues: {
      name: initialData?.name || "",
      abbreviation: initialData?.abbreviation || "",
      state: initialData?.state || null,
      isMetroCity: initialData?.isMetroCity || false,
      image: initialData?.thumbnail || null,
    },
    validationSchema: forCity ? addCityValidationSchema : validationSchema,
    onSubmit: () => {},
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendErrorMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const result = await submitDataToParentHandler(formik.values);
        if (result) {
          formik.resetForm();
          handleClose();
        }
      }
    });
  };

  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleClose();
      }}
      handleSubmit={handleSubmit}
    >
      <Stack>
        {!hideImageUpload && (
          <UploadBox
            inputName="thumbnailFile"
            fileData={formik.values.image}
            handleBannerChange={(event) => {
              formik.setFieldValue("image", event.currentTarget.files[0]);
            }}
            title="Click to upload thumbnail"
            recommendedSize="500px500px"
          />
        )}

        {forCity && (
          <Autocomplete
            id="state"
            options={states}
            getOptionLabel={(option) => capitalize(option.name)}
            value={formik.values.state}
            onChange={(event, value) =>
              formik.setFieldValue("state", {
                name: value.name,
                id: value._id,
              })
            }
            onBlur={formik.handleBlur}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select State"
                error={formik.touched.state && Boolean(formik.errors.state)}
                helperText={formik.touched.state && formik.errors.state && "State is required"}
                margin="normal"
                size="small"
              />
            )}
          />
        )}

        <TextField
          fullWidth
          id="name"
          name="name"
          label="Name"
          value={formik.values.name}
          onChange={formik.handleChange}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
          margin="normal"
          size="small"
        />

        {!forCity && (
          <TextField
            fullWidth
            id="abbreviation"
            name="abbreviation"
            label="Abbreviation"
            value={formik.values.abbreviation}
            onChange={formik.handleChange}
            error={formik.touched.abbreviation && Boolean(formik.errors.abbreviation)}
            helperText={formik.touched.abbreviation && formik.errors.abbreviation}
            margin="normal"
            size="small"
          />
        )}
        {forCity && (
          <FormControlLabel
            control={
              <Checkbox
                sx={{ ml: 1 }}
                id="isMetroCity"
                name="isMetroCity"
                checked={formik.values.isMetroCity}
                onChange={formik.handleChange}
              />
            }
            label="Is Metro City?"
          />
        )}
      </Stack>
      <Loading isOpen={isLoading} />
    </StyledModal>
  );
}

export default AdminLocationModal;
