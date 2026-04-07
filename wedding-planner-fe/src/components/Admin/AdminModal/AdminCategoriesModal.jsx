import React, { useEffect, useState } from "react";
import * as Yup from "yup";
import {
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Card,
  CardContent,
  CardActions,
  Divider,
  Collapse,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import { CloudUpload } from "@mui/icons-material";
import Loading from "@src/components/Global/Loading/Loading";
import { useFormik } from "formik";
import { urlToFileObj } from "@src/utils/fetchUrl";
import ErrorService from "@src/services/errorService";

import StyledModal from "../Modal/Modal";
import UploadBox from "../Common/UploadBox/UploadBox";
import { styles } from "../AdminCategories/adminCategories.styles";

const createValidationSchema = ({
  showOnlyBanner,
  hideImageUpload,
  noSubCategoryOpt,
  forSubCategory,
}) => {
  const fileValidation = Yup.mixed()
    .test(
      "fileType",
      "Unsupported File Format",
      (value) => !value || ["image/jpeg", "image/png", "image/gif"].includes(value?.type)
    )
    .test("fileSize", "File size is too large", (value) => !value || value.size <= 5 * 1024 * 1024);

  const formValidation = Yup.object({
    name: Yup.string()
      .matches(/^[A-Za-z0-9 ]+$/, "Only word and numbers with no special characters allowed")
      .max(30, "Name must be at most 50 characters")
      .required("Name is required"),
    description: Yup.string().notRequired(),
    bannerFile: hideImageUpload
      ? Yup.mixed().notRequired()
      : fileValidation.required("Banner image is required"),
    thumbnailFile:
      hideImageUpload || showOnlyBanner
        ? Yup.mixed().notRequired()
        : fileValidation.required("Thumbnail image is required"),
  });

  const schemaFields = {
    mainCategory: formValidation,
    subcategories: Yup.array().of(Yup.mixed()).min(1, "At least one subcategory is required"),
  };

  if (noSubCategoryOpt) {
    delete schemaFields.subcategories;
  }

  if (forSubCategory) {
    return formValidation;
  }

  return Yup.object(schemaFields);
};

function AdminCategoriesModal({
  isOpen,
  handleClose,
  initialData = {},
  modalTitle,
  showOnlyBanner = true,
  noSubCategoryOpt = true,
  submitDataToParentHandler,
  isLoading,
  hideImageUpload = false,
  subCategoryLabel = "SubCategory",
  showCheckboxes = false,
}) {
  const mainCategoryValidationSchema = createValidationSchema({
    showOnlyBanner,
    hideImageUpload,
    noSubCategoryOpt,
  });
  const subCategoryFromValidationSchema = createValidationSchema({
    showOnlyBanner,
    hideImageUpload,
    noSubCategoryOpt,
    forSubCategory: true,
  });
  const [openSubCategoryForm, setOpenSubCategoryForm] = useState(false);

  const formik = useFormik({
    initialValues: {
      mainCategory: {
        name: initialData?.name ?? "",
        description: initialData?.description ?? "",
        isFeatured: initialData?.isFeatured ?? false,
        isPrimary: initialData?.isPrimary ?? false,
        bannerFile: null,
        thumbnailFile: null,
      },
      subcategories: initialData?.subcategories || [],
      subCategoriesToBeDeleted: [],
    },
    validationSchema: mainCategoryValidationSchema,
    onSubmit: () => {},
    enableReinitialize: true,
  });

  const formik2 = useFormik({
    initialValues: {
      name: "",
      description: "",
      bannerFile: null,
      thumbnailFile: null,
    },
    validationSchema: subCategoryFromValidationSchema,
    onSubmit: () => {},
  });

  // @Fetch and set file objects from URLs
  useEffect(() => {
    (async () => {
      if (initialData?.banner && formik.values.mainCategory.bannerFile === null) {
        const file = await urlToFileObj(initialData.banner);
        formik.setFieldValue("mainCategory.bannerFile", file);
      }
      if (
        initialData?.thumbnail &&
        formik.values.mainCategory.thumbnailFile === null &&
        !showOnlyBanner
      ) {
        const file = await urlToFileObj(initialData.thumbnail);
        formik.setFieldValue("mainCategory.thumbnailFile", file);
      }
    })();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData, showOnlyBanner]);

  // @Handlers

  const handleAddSubcategory = () => {
    setOpenSubCategoryForm(true);
  };
  const handleSubCategoryFormClose = () => {
    formik2.resetForm();
    setOpenSubCategoryForm(false);
  };

  const handleSaveSubCategory = (e) => {
    e.stopPropagation();
    e.preventDefault(); // Prevent default form submission behavior

    formik2.setTouched(
      {
        name: true,
        description: true,
        bannerFile: true,
        thumbnailFile: true,
      },
      false
    );

    formik2.validateForm().then((errors) => {
      if (formik2.isValid && Object.keys(errors).length === 0) {
        setOpenSubCategoryForm(false);
        formik.setFieldValue("subcategories", [
          ...formik.values.subcategories,
          { ...formik2.values },
        ]);
        formik2.resetForm(); // Reset form only if there are no errors
      } else {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      }
    });
  };

  const handleFileDataUploading = (e, forFormik2 = false) => {
    const files = e.target.files ? e.target.files[0] : null;
    if (forFormik2) {
      formik2.setFieldValue(e.target.name, files);
    } else {
      formik.setFieldValue(e.target.name, files);
    }
  };

  const handleRemoveSubcategory = (index) => {
    const { subcategories } = formik.values;
    if (subcategories[index] && subcategories[index]._id) {
      formik.setFieldValue("subCategoriesToBeDeleted", [
        ...formik.values.subCategoriesToBeDeleted,
        subcategories[index]._id,
      ]);
    }
    const newSubcategories = subcategories.filter((_, idx) => idx !== index);
    formik.setFieldValue("subcategories", newSubcategories);
  };

  const handleModalClose = () => {
    formik.resetForm();
    handleClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    formik.setTouched(
      {
        mainCategory: {
          name: true,
          description: true,
          bannerFile: true,
          thumbnailFile: true,
        },
        subcategories: true,
      },
      false
    );

    formik.validateForm().then(async (errors) => {
      if (formik.isValid && Object.keys(errors).length === 0) {
        const result = await submitDataToParentHandler({
          ...formik.values.mainCategory,
          subcategories: formik.values.subcategories,
          subCategoriesToBeDeleted: formik.values.subCategoriesToBeDeleted,
        });
        if (result) {
          handleModalClose();
        }
      } else {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      }
    });
  };

  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={() => {
        if (!isLoading) handleModalClose();
      }}
      hideCta
    >
      <Stack direction="column" rowGap={2} p={1}>
        {!hideImageUpload && (
          <Stack direction="column" alignItems="center" rowGap={3}>
            <UploadBox
              inputName="mainCategory.bannerFile"
              fileData={formik.values.mainCategory.bannerFile}
              handleBannerChange={handleFileDataUploading}
              title="Click to upload banner"
              recommendedSize="1920x1080px"
              error={
                formik.touched.mainCategory?.bannerFile && formik.errors.mainCategory?.bannerFile
              }
            />
            {!showOnlyBanner && (
              <UploadBox
                inputName="mainCategory.thumbnailFile"
                fileData={formik.values.mainCategory.thumbnailFile}
                handleBannerChange={handleFileDataUploading}
                title="Click to upload thumbnail"
                recommendedSize="500px500px"
                error={
                  formik.touched.mainCategory?.thumbnailFile &&
                  formik.errors.mainCategory?.thumbnailFile
                }
              />
            )}
          </Stack>
        )}
        <TextField
          name="mainCategory.name"
          label="Name"
          value={formik.values.mainCategory.name}
          onChange={(e) => {
            const value = e.target.value || "";
            formik.setFieldValue("mainCategory.name", value.toLowerCase());
          }}
          onBlur={formik.handleBlur}
          error={formik.touched.mainCategory?.name && Boolean(formik.errors.mainCategory?.name)}
          helperText={
            (formik.touched.mainCategory?.name && formik.errors.mainCategory?.name) ||
            (modalTitle.toLowerCase().includes("tag")
              ? "Please do not join words of tag name, space between words is mandatory."
              : "")
          }
        />
        <TextField
          name="mainCategory.description"
          label="Description"
          multiline
          value={formik.values.mainCategory.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.mainCategory?.description &&
            Boolean(formik.errors.mainCategory?.description)
          }
          helperText={
            formik.touched.mainCategory?.description && formik.errors.mainCategory?.description
          }
          fullWidth
        />
        {showCheckboxes && (
          <>
            <FormControlLabel
              css={styles.label}
              control={
                <Checkbox
                  id="isFeatured"
                  name="isFeatured"
                  checked={formik.values.mainCategory.isFeatured}
                  onChange={(e, value) => {
                    formik.setFieldValue("mainCategory.isFeatured", value);
                  }}
                  onBlur={formik.handleBlur}
                />
              }
              label="Is Featured"
            />
            <FormControlLabel
              css={styles.label}
              control={
                <Checkbox
                  id="isPrimary"
                  name="isPrimary"
                  checked={formik.values.mainCategory.isPrimary}
                  onChange={(e, value) => {
                    formik.setFieldValue("mainCategory.isPrimary", value);
                  }}
                  onBlur={formik.handleBlur}
                />
              }
              label="Is Primary"
            />
          </>
        )}

        {!noSubCategoryOpt && (
          <>
            <Divider />
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="h6">Add {subCategoryLabel}</Typography>
              <Button startIcon={<AddCircleOutlineIcon />} onClick={handleAddSubcategory}>
                Add {subCategoryLabel}
              </Button>
            </Stack>
            {formik.touched.subcategories && formik.errors.subcategories && (
              <Typography variant="p6" color="error">
                {formik.errors.subcategories}
              </Typography>
            )}
            <Collapse in={openSubCategoryForm} timeout="auto" unmountOnExit>
              <Stack direction="column" rowGap={2}>
                {!hideImageUpload && (
                  <>
                    <Button
                      css={styles.uploadButton}
                      variant="contained"
                      component="label"
                      startIcon={<CloudUpload />}
                    >
                      {formik2.values.bannerFile ? formik2.values.bannerFile.name : "Upload Banner"}
                      <input
                        accept="image/*"
                        type="file"
                        name="bannerFile"
                        hidden
                        onChange={(e) => handleFileDataUploading(e, true)}
                      />
                    </Button>
                    {formik2.touched.bannerFile && formik2.errors.bannerFile && (
                      <Typography textAlign="center" variant="p6" color="error">
                        {formik2.errors.bannerFile}
                      </Typography>
                    )}
                    {!showOnlyBanner && (
                      <>
                        <Button
                          color="inherit"
                          css={styles.uploadButton}
                          variant="contained"
                          component="label"
                          startIcon={<CloudUpload />}
                        >
                          {formik2.values.thumbnailFile
                            ? formik2.values.thumbnailFile.name
                            : "Upload Thumbnail"}

                          <input
                            accept="image/*"
                            type="file"
                            name="thumbnailFile"
                            hidden
                            onChange={(e) => handleFileDataUploading(e, true)}
                          />
                        </Button>
                        {formik2.touched.thumbnailFile && formik2.errors.thumbnailFile && (
                          <Typography textAlign="center" variant="p6" color="error">
                            {formik2.errors.thumbnailFile}
                          </Typography>
                        )}
                      </>
                    )}
                  </>
                )}

                <TextField
                  name="name"
                  label="Name"
                  value={formik2.values.name}
                  onChange={(e) => {
                    const value = e.target.value || "";
                    formik2.setFieldValue("name", value.toLowerCase());
                  }}
                  onBlur={formik2.handleBlur}
                  error={formik2.touched?.name && Boolean(formik2.errors?.name)}
                  helperText={
                    (formik2.touched?.name && formik2.errors?.name) ||
                    (modalTitle.toLowerCase().includes("tag")
                      ? "Please do not join words of tag name, space between words is mandatory."
                      : "")
                  }
                  fullWidth
                />
                <TextField
                  name="description"
                  label="Description"
                  multiline
                  value={formik2.values.description}
                  onChange={formik2.handleChange}
                  onBlur={formik2.handleBlur}
                  error={formik2.touched?.description && Boolean(formik2.errors?.description)}
                  helperText={formik2.touched?.description && formik2.errors?.description}
                  fullWidth
                />
                <Stack direction="row" justifyContent="flex-end" spacing={2}>
                  <Button variant="outlined" size="small" onClick={handleSubCategoryFormClose}>
                    Cancel
                  </Button>
                  <Button variant="contained" size="small" onClick={handleSaveSubCategory}>
                    Save
                  </Button>
                </Stack>
              </Stack>
            </Collapse>
            <Divider />
            {formik.values.subcategories?.map((subcategory, index) => (
              <Card
                key={subcategory.name}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <CardContent>
                  <Typography variant="h6">{subcategory.name}</Typography>
                  <Typography variant="p8">{subcategory.description}</Typography>
                  {/* Display other subcategory details */}
                </CardContent>
                <CardActions>
                  <IconButton onClick={() => handleRemoveSubcategory(index)}>
                    <CloseIcon />
                  </IconButton>
                </CardActions>
              </Card>
            ))}
          </>
        )}
        <Stack direction="row" justifyContent="space-between" pt={2}>
          <Button variant="outlined" onClick={handleClose}>
            Close
          </Button>
          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </Stack>
      </Stack>

      <Loading isOpen={isLoading} />
    </StyledModal>
  );
}

export default React.memo(AdminCategoriesModal);
