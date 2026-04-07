/* eslint-disable indent */
import { useCallback, useEffect, useState } from "react";
import * as Yup from "yup";
import { Typography, TextField, Stack, Autocomplete, Chip, Box, Button } from "@mui/material";
import { useFormik } from "formik";
import { useSelector } from "react-redux";
import { selectBlogCategories } from "@src/store/slices/siteGlobals";
import { useAllTags } from "@src/hooks/useReduxData";
import QuillEditor from "@src/components/Global/QuillEditor/QuillEditor";
import Loading from "@src/components/Global/Loading/Loading";
import { urlToFileObj } from "@src/utils/fetchUrl";
import ErrorService from "@src/services/errorService";

import { capitalize } from "@src/utils/commonFn";
import UploadBox from "../Common/UploadBox/UploadBox";
import StyledModal from "../Modal/Modal";
import { styles } from "./adminBlog.styles";

const validationSchema = Yup.object({
  title: Yup.string()
    .matches(/^[a-zA-Z0-9\s]+$/, "No special characters allowed")
    .required("Title is required"),
  authorName: Yup.string().required("Author name is required"),
  readTime: Yup.number()
    .positive("Read time must be a positive number")
    .integer("Read time must be an integer")
    .required("Read time is required"),
  category: Yup.string().required("Category is required").nonNullable(),
  tags: Yup.array().of(Yup.string()).min(1, "At least one tag is required"),
  description: Yup.string().required("Description is required"),
  banner: Yup.mixed()
    .test(
      "fileSize",
      "File too large",
      (value) => !value || (value && value.size <= 1024 * 1024 * 5)
    )
    .test(
      "fileType",
      "Unsupported file format",
      (value) => !value || (value && ["image/jpeg", "image/png", "image/gif"].includes(value.type))
    )
    .required("Banner image is required"),
});

function AdminBlogModal({
  isOpen,
  handleClose,
  initialData = {},
  modalTitle,
  handleModalSubmit,
  isLoading,
}) {
  const [imageUploadingLoading, setImageUploadingLoading] = useState(false);
  // #I need this logic later on , please don't delete it
  // const tagDetailsFromDB = useMemo(() => {
  //   const allTags = [];

  //   if (initialData?.tagDetails?.length) {
  //     initialData?.tagDetails?.forEach((tag) => {
  //       allTags.push(tag);

  //       if (tag?.matchedSubTags?.length) {
  //         tag?.matchedSubTags?.forEach((subTag) => {
  //           allTags.push({
  //             _id: subTag?._id,
  //             tagLabel: subTag?.subTagLabel,
  //             tagSlug: subTag?.subTagSlug,
  //           });
  //         });
  //       }
  //     });
  //   }

  //   return allTags;
  // }, [initialData?.tagDetails]);

  const allTags = useAllTags();
  const [uploadedImages, setUploadedImages] = useState(() => {
    if (initialData?.assets?.length) {
      return initialData?.assets?.map((img) => img.assetUrl);
    }
    return [];
  });
  const [newlyUploadedImage, setNewlyUploadedImage] = useState([]);

  const blogCategories = useSelector(selectBlogCategories);
  const formik = useFormik({
    initialValues: {
      title: initialData?.title || "",
      authorName: initialData?.author || "",
      readTime: initialData?.readTime || "",
      category: initialData?.category || "",
      tags: initialData?.tags || [],
      description: initialData?.description || "",
      banner: null,
    },
    validationSchema,
    onSubmit: () => {},
  });

  // @Fetch and set file objects from URLs
  useEffect(() => {
    (async () => {
      if (initialData?.banner && formik.values.banner === null) {
        const result = await urlToFileObj(initialData.banner);
        if (result) {
          formik.setFieldValue("banner", result);
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  const handleFileDataUploading = (e) => {
    const files = e.target.files ? e.target.files[0] : null;
    formik.setFieldValue(e.target.name, files);
  };

  const handleDescriptionChange = (html) => {
    formik.setFieldValue("description", html);
  };

  const handleImageUpload = (fileUrls, forUploadedImage = false, forNewlyUploadedImage = false) => {
    if (forUploadedImage) {
      setUploadedImages([...fileUrls]);
      return;
    }
    if (forNewlyUploadedImage) {
      setNewlyUploadedImage([...fileUrls]);
      return;
    }

    const updateFunction = initialData?._id ? setNewlyUploadedImage : setUploadedImages;

    updateFunction((prev) => [...prev, ...fileUrls]);
  };

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      formik.setTouched(
        {
          authorName: true,
          banner: true,
          category: true,
          description: true,
          readTime: true,
          tags: true,
          title: true,
        },
        false
      );

      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          const result = await handleModalSubmit({
            ...formik.values,
            uploadedImages,
            newlyUploadedImage,
          });
          if (result) {
            handleClose();
          }
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    },
    [formik, handleClose, handleModalSubmit, newlyUploadedImage, uploadedImages]
  );

  const handleModalClose = () => {
    formik.resetForm();
    handleClose();
  };

  return (
    <StyledModal
      modalTitle={modalTitle}
      open={isOpen}
      handleClose={handleModalClose}
      handleSubmit={handleModalSubmit}
      hideCta
      customModalWrapperStyles={styles.modalWrapperStyles}
    >
      <Stack direction="column" spacing={2} p={1}>
        <UploadBox
          inputName="banner"
          fileData={formik.values.banner}
          handleBannerChange={handleFileDataUploading}
          title="Click to upload banner"
          recommendedSize="1920x1080px"
          error={formik.touched.banner && formik.errors.banner}
        />
        <TextField
          fullWidth
          id="title"
          name="title"
          label="Title"
          value={formik.values.title}
          onChange={formik.handleChange}
          error={formik.touched.title && Boolean(formik.errors.title)}
          helperText={formik.touched.title && formik.errors.title}
        />
        <TextField
          fullWidth
          id="authorName"
          name="authorName"
          label="Author Name"
          value={formik.values.authorName}
          onChange={formik.handleChange}
          error={formik.touched.authorName && Boolean(formik.errors.authorName)}
          helperText={formik.touched.authorName && formik.errors.authorName}
        />
        <TextField
          fullWidth
          id="readTime"
          name="readTime"
          label="Read Time (minutes)"
          type="number"
          value={formik.values.readTime}
          onChange={formik.handleChange}
          error={formik.touched.readTime && Boolean(formik.errors.readTime)}
          helperText={formik.touched.readTime && formik.errors.readTime}
        />
        <Autocomplete
          options={blogCategories}
          getOptionLabel={(option) => capitalize(option.categoryName)}
          onChange={(event, value) => {
            formik.setFieldValue("category", value ? value._id : "");
          }}
          value={blogCategories.find((category) => category._id === formik.values.category) || null}
          onBlur={() => formik.setFieldTouched("category", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="category"
              name="category"
              label="Select Blog Category"
              error={formik.touched.category && Boolean(formik.errors.category)}
              helperText={formik.touched.category && formik.errors.category}
              margin="normal"
            />
          )}
        />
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
          renderTags={(value, getTagProps) =>
            value.length > 3
              ? [
                  <Chip
                    key={value[0].id}
                    label={value[0].tagLabel}
                    {...getTagProps({ index: 0 })}
                  />,
                  <Chip
                    key="more"
                    label={`+${value.length - 1} more`}
                    {...getTagProps({ index: 1 })}
                  />,
                ]
              : value.map((option, index) => (
                  <Chip key={option.id} label={option.tagLabel} {...getTagProps({ index })} />
                ))
          }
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
        <Box>
          <QuillEditor
            editorHtml={formik.values.description}
            handleChange={handleDescriptionChange}
            placeholder="Write your blog content here"
            showImagesAndVideosOpt
            handleImageUpload={handleImageUpload}
            uploadedImages={uploadedImages}
            newlyUploadedImage={newlyUploadedImage}
            forEditBlog={initialData?._id}
            setImageUploadingLoading={setImageUploadingLoading}
          />
          {formik.touched.description && Boolean(formik.errors.description) && (
            <Typography variant="p6" color="error" mt={1}>
              {formik.errors.description}
            </Typography>
          )}
        </Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" pt={2}>
          <Button variant="outlined" onClick={handleModalClose}>
            Close
          </Button>
          <Button variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
        </Stack>
      </Stack>
      <Loading isOpen={isLoading || imageUploadingLoading} />
    </StyledModal>
  );
}

export default AdminBlogModal;
