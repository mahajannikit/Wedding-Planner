import React from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import {
  Button,
  TextField,
  MenuItem,
  Stack,
  Autocomplete,
  Divider,
  createFilterOptions,
} from "@mui/material";
import StyledModal from "@src/components/Admin/Modal/Modal";
import UploadBox from "@src/components/Admin/Common/UploadBox/UploadBox";
import Loading from "@src/components/Global/Loading/Loading";
import { useAllTags } from "@src/hooks/useReduxData";
import ErrorService from "@src/services/errorService";
import { capitalize } from "@src/utils/commonFn";

const filter = createFilterOptions();

const validationSchema = yup.object({
  assetType: yup.string().required("Asset type is required"),
  videoUrl: yup.string().when("assetType", {
    is: (val) => val === "video",
    then: () => yup.string().required("Video URL is required").url("Enter a valid URL"),
    otherwise: () => yup.string(),
  }),
  tags: yup.array().of(yup.string()).min(1, "At least one tag is required"),
  fileData: yup
    .array()
    .of(
      yup
        .mixed()
        .test(
          "fileSize",
          "File too large",
          (value) => !value || (value && value.size <= 1024 * 1025 * 5)
        )
        .test(
          "fileType",
          "Unsupported file format",
          (value) =>
            !value || (value && ["image/jpeg", "image/png", "image/gif"].includes(value.type))
        )
    )
    .min(1, "Please upload at least one image"), // Ensures at least one file is uploaded
});

function AddAssetPortfolioModal({
  albumNames,
  isAddAssetsModalOpen,
  handleModalClose,
  loading,
  handleModalSubmit,
  fetcher = () => {},
}) {
  const allTags = useAllTags();
  const formik = useFormik({
    initialValues: { album: "", assetType: "", videoUrl: "", fileData: [], tags: [] },
    validationSchema,
    onSubmit: () => {},
  });

  // Dummy album names for demonstration

  const handleFileDataUploading = (e) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    formik.setFieldValue("fileData", files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    formik.submitForm().then(async () => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        const response = await handleModalSubmit(formik.values);
        if (response) {
          formik.resetForm();
          handleModalClose();
          fetcher();
        }
      }
    });
  };

  return (
    <StyledModal
      modalTitle="Add Images/Videos"
      open={isAddAssetsModalOpen}
      handleClose={() => {
        if (!loading) handleModalClose();
        formik.resetForm();
      }}
      hideCta
    >
      <Stack direction="column" rowGap={2} px={1}>
        <UploadBox
          inputName="bannerFile"
          fileData={formik.values.fileData}
          handleBannerChange={handleFileDataUploading}
          title={
            formik.values.assetType === "video"
              ? "Click to upload thumbnail image"
              : "Click to upload images"
          }
          recommendedSize="1920x1080px"
          error={formik.touched.fileData && formik.errors.fileData}
          multiple={formik.values.assetType !== "video"}
        />
        <Autocomplete
          id="album-autocomplete"
          options={albumNames}
          getOptionLabel={(option) => option}
          value={formik.values.album}
          onChange={(event, newValue) => {
            formik.setFieldValue("album", newValue === null ? "" : newValue);
          }}
          filterOptions={(options, params) => {
            const filtered = filter(options, params);
            const { inputValue } = params;
            const isExisting = options.some((option) => inputValue === option);
            if (inputValue !== "" && !isExisting) {
              filtered.push(`${inputValue}`);
            }
            return filtered;
          }}
          selectOnFocus
          clearOnBlur
          handleHomeEndKeys
          freeSolo
          renderOption={(props, option) => <li {...props}>{option}</li>}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select or add an album"
              error={formik.touched.album && Boolean(formik.errors.album)}
              helperText={formik.touched.album && formik.errors.album}
            />
          )}
        />
        <TextField
          select
          label="Asset Type"
          name="assetType"
          value={formik.values.assetType}
          onChange={formik.handleChange}
          helperText={formik.touched.assetType && formik.errors.assetType}
          error={formik.touched.videoUrl && Boolean(formik.errors.videoUrl)}
        >
          <MenuItem value="image">Image</MenuItem>
          <MenuItem value="video">Video</MenuItem>
        </TextField>

        {formik.values.assetType === "video" && (
          <TextField
            name="videoUrl"
            label="Video URL"
            value={formik.values.videoUrl}
            onChange={formik.handleChange}
            helperText={
              (formik.touched.videoUrl && formik.errors.videoUrl) ||
              "Only youtube, vimeo, dailymotion and direct video links accepted."
            }
            error={formik.touched.videoUrl && Boolean(formik.errors.videoUrl)}
          />
        )}
        <Autocomplete
          multiple
          options={allTags || []}
          getOptionLabel={(option) => capitalize(option.tagLabel)}
          value={(allTags || []).filter((sc) => formik.values.tags.includes(sc._id))}
          onChange={(event, value) => {
            formik.setFieldValue(
              "tags",
              value.map((item) => item._id)
            );
          }}
          onBlur={() => formik.setFieldTouched("tags", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select Tags"
              placeholder="tags"
              error={formik.touched.tags && Boolean(formik.errors.tags)}
              helperText={formik.touched.tags && formik.errors.tags}
            />
          )}
        />
        <Divider />
        <Stack direction="row" justifyContent="space-between">
          <Button variant="outlined" onClick={handleModalClose}>
            Close
          </Button>
          <Button variant="contained" disabled={loading} onClick={handleSubmit}>
            Submit
          </Button>
        </Stack>
      </Stack>
      {loading && <Loading isOpen={loading} />}
    </StyledModal>
  );
}

export default AddAssetPortfolioModal;
