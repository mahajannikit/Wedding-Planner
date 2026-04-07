/* eslint-disable indent */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-restricted-syntax */
/* eslint-disable jsx-a11y/label-has-associated-control */
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { selectSiteGlobals, selectTags } from "@src/store/slices/siteGlobals";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFormik } from "formik";
import {
  Autocomplete,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  ImageList,
  ImageListItem,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ErrorService from "@src/services/errorService";
import Loading from "@src/components/Global/Loading/Loading";
import { capitalize, transformImagePath } from "@src/utils/commonFn";

import { AddAPhoto, CloudUpload, Delete } from "@mui/icons-material";
import { StyledButton } from "@src/theme/Global.styles";
import { COLORS } from "@src/lib/constants/colors";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { INVITES_TYPE, INVITES_VIDEO_SOURCE } from "@src/lib/constants/invites.constants";

import StyledModal from "../Modal/Modal";
import { styles } from "./adminInvites.styles";

const validationSchema = Yup.object({
  inviteType: Yup.string().required("Invite type is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  price: Yup.number()
    .positive("Price must be a positive number")
    .integer("Price must be an integer")
    .required("Price is required"),
  weddingThemeId: Yup.string().required("Wedding Theme is required"),
  weddingCultureId: Yup.string().required("Wedding Culture is required"),
  tags: Yup.array().of(Yup.string()).min(1, "At least one tag is required"),
  videoSource: Yup.string().when("inviteType", {
    is: INVITES_TYPE.VIDEO_CARD,
    then: () =>
      Yup.string()
        .required("Video source type is required")
        .oneOf(Object.values(INVITES_VIDEO_SOURCE), "Invalid video source type"),
    otherwise: () => Yup.string().nullable(),
  }),
  videoUrl: Yup.string().when(["inviteType", "videoSource"], {
    is: (inviteType, videoSource) =>
      inviteType === INVITES_TYPE.VIDEO_CARD && videoSource === INVITES_VIDEO_SOURCE.VIDEO_LINK,
    then: () => Yup.string().url("Invalid URL").required("Video link is required"),
    otherwise: () => Yup.string().nullable(),
  }),
  videoFile: Yup.mixed().when(["inviteType", "videoSource"], {
    is: (inviteType, videoSource) =>
      inviteType === INVITES_TYPE.VIDEO_CARD && videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE,
    then: () =>
      Yup.mixed()
        .required("A video file is required")
        .test(
          "fileFormat",
          "Unsupported Format",
          (value) => value && ["video/mp4", "video/mov", "video/avi"].includes(value.type)
        ),
    otherwise: () => Yup.mixed().nullable(),
  }),
  fileData: Yup.array()
    .of(
      Yup.mixed().test(
        "fileType",
        "Unsupported file format",
        (value) =>
          !value || (value && ["image/jpeg", "image/png", "image/gif"].includes(value.type))
      )
    )
    .min(1, "Please upload at least one image")
    .max(5, "Can't upload more than 5 photos"),
});

function AddAdminInviteModal({
  initialData,
  isOpen,
  handleModalClose,
  submitDataToParentHandler,
  isLoading,
}) {
  const isMounted = useRef(false);
  const uploadInputRef = useRef(null);
  const initialAssets = useMemo(() => {
    if (initialData?.assets?.length > 0) {
      return initialData?.assets?.map((asset) => ({
        id: asset._id,
        src: transformImagePath(asset.assetUrl),
      }));
    }
    return [];
  }, [initialData?.assets]);

  const [imagesList, setImagesList] = useState(initialAssets);
  const [assetsIdToBeDeleted, setAssetsIdToBeDeleted] = useState([]);

  const siteGlobals = useSelector(selectSiteGlobals);

  const weddingThemes = useMemo(
    () =>
      siteGlobals?.weddingThemes.map((item) => ({
        id: item._id,
        label: item.categoryName,
      })),
    [siteGlobals?.weddingThemes]
  );

  const weddingCultures = useMemo(
    () =>
      siteGlobals?.weddingCultures.map((item) => ({
        id: item._id,
        label: item.categoryName,
      })),
    [siteGlobals?.weddingCultures]
  );

  const tags = useSelector(selectTags);
  const allTags = useMemo(() => {
    const temp = [];
    tags.forEach((tag) => {
      temp.push(tag);
      if (tag.subTags.length > 0) {
        tag.subTags.forEach((subTag) => {
          temp.push({
            tagLabel: subTag.subTagLabel,
            _id: subTag._id,
          });
        });
      }
    });
    return temp;
  }, [tags]);

  const initialTags = useMemo(() => {
    if (initialData?.assets?.length > 0) {
      const tagIds = initialData.assets[0].tags || [];
      const tagData = allTags.filter((item) => tagIds.includes(item?._id)).map((item) => item._id);
      return tagData;
    }
    return [];
  }, [allTags, initialData?.assets]);

  const formik = useFormik({
    initialValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      price: initialData?.price || "",
      inviteType: initialData?.inviteType || "",
      weddingThemeId: initialData?.weddingThemeId || "",
      weddingCultureId: initialData?.weddingCultureId || "",
      videoSource: initialData?.assets[0]?.videoSource || INVITES_VIDEO_SOURCE.VIDEO_LINK,
      videoUrl: initialData?.videoUrl || "",
      videoFile: initialData?.videoFile || null,
      fileData: initialData?.fileData || [],
      tags: initialTags,
    },
    validationSchema,
    onSubmit: () => {},
  });

  useEffect(() => {
    if (isMounted.current) {
      let assetsDelete = [];

      if (initialAssets?.length) {
        assetsDelete = [...initialAssets];
      }

      const asset = initialData?.assets[0];
      if (asset?.videoUrl) {
        assetsDelete.push({
          id: asset._id,
          src: asset.videoUrl,
        });
      }

      setImagesList([]);
      formik.setFieldValue("fileData", []);
      formik.setFieldValue("videoFile", null);
      formik.setFieldValue("videoUrl", "");
      formik.setFieldValue("videoSource", INVITES_VIDEO_SOURCE.VIDEO_LINK);

      setAssetsIdToBeDeleted(assetsDelete);
    }
    const clear = setTimeout(() => {
      isMounted.current = true;
    }, 2000);

    return () => {
      clearTimeout(clear);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.inviteType]);

  const handleFileDataUploading = (e) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    const currentImagesCount = imagesList.length;
    let maxFilesAllowed = 5;
    let maxFilesMessage = `Max. 5 files can be uploaded, remaining count: ${
      5 - currentImagesCount
    }`;

    if (formik.values.inviteType === INVITES_TYPE.VIDEO_CARD) {
      maxFilesAllowed = 1;
      maxFilesMessage = "Max. 1 file can be uploaded";
    }

    if (files.length > maxFilesAllowed - currentImagesCount) {
      ErrorService.sendWarnMessage(maxFilesMessage);
      return;
    }

    const validFiles = files.filter((file) => file); // Assuming further validation is needed

    if (validFiles.length === 0) {
      return; // No valid files to process
    }

    // Append new valid files to existing file data in formik
    const allValidFiles =
      formik.values.inviteType === INVITES_TYPE.VIDEO_CARD
        ? validFiles
        : [...(formik.values.fileData || []), ...validFiles];
    formik.setFieldValue("fileData", allValidFiles);

    const newImageList = validFiles.map((file) => ({
      id: new Date().getTime() + file.name, // unique ID using timestamp and filename
      src: URL.createObjectURL(file),
    }));

    if (formik.values.inviteType === INVITES_TYPE.VIDEO_CARD) {
      setImagesList(() => [...newImageList]);
    } else {
      setImagesList((prev) => [...prev, ...newImageList]);
    }
  };

  const handleVideoUpload = (e) => {
    const files = e.target.files ? e.target.files[0] : null;
    if (files?.length > 1) {
      ErrorService.sendWarnMessage("Only one video file can be uploaded");
      return;
    }
    formik.setFieldValue("videoFile", files);
  };

  const handleSubmit = (e) => {
    e.stopPropagation();
    e.preventDefault();

    formik.setTouched(
      {
        description: true,
        title: true,
        fileData: true,
        inviteType: true,
        tags: true,
        videoUrl: true,
        videoFile: true,
        price: true,
        videoSource: true,
        weddingCultureId: true,
        weddingThemeId: true,
      },
      false
    );
    formik.validateForm().then(async (errors) => {
      if (formik.isValid && Object.keys(errors).length === 0) {
        const result = await submitDataToParentHandler({
          ...formik.values,
          ...(initialData ? { assetsIdToBeDeleted } : {}),
        });
        if (result) {
          formik.resetForm();
          handleModalClose();
        }
      }
    });
  };

  const handleClose = () => {
    formik.resetForm();
    if (!isLoading) handleModalClose();
  };

  const handleDelete = (item) => {
    const updatedImageList = imagesList.filter((img) => img.id !== item.id);
    setImagesList(updatedImageList);

    const findIdInInitialAsset = initialAssets.find((img) => img.id === item.id);
    if (findIdInInitialAsset) {
      setAssetsIdToBeDeleted((prev) => [
        ...prev,
        {
          id: findIdInInitialAsset.id,
          src: findIdInInitialAsset.src,
        },
      ]);
    }

    const updatedFileData = formik.values.fileData.filter((file) => {
      const fileUrl = URL.createObjectURL(file);
      return fileUrl !== item.imgUrl; // or another identifier check
    });
    formik.setFieldValue("fileData", updatedFileData);
  };

  return (
    <StyledModal
      modalTitle={initialData ? "Edit Invite" : "Add New Invite"}
      open={isOpen}
      handleClose={handleClose}
      hideCta
    >
      <Stack direction="column" rowGap={3} px={1} pt={1}>
        <TextField
          select
          label="Invite Type"
          name="inviteType"
          value={formik.values.inviteType}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          helperText={formik.touched.inviteType && formik.errors.inviteType}
          error={formik.touched.inviteType && Boolean(formik.errors.inviteType)}
        >
          <MenuItem value={INVITES_TYPE.WEDDING_CARD}>Wedding Card</MenuItem>
          <MenuItem value={INVITES_TYPE.SAVE_THE_DATE}>Save the date</MenuItem>
          <MenuItem value={INVITES_TYPE.VIDEO_CARD}>Video Card</MenuItem>
        </TextField>
        {formik.values.inviteType === INVITES_TYPE.VIDEO_CARD && (
          <>
            <FormControl component="fieldset">
              <FormLabel component="legend">Select Video Source</FormLabel>
              <RadioGroup
                aria-label="video-source"
                name="videoSource"
                value={formik.values.videoSource}
                onChange={formik.handleChange}
              >
                <FormControlLabel
                  value={INVITES_VIDEO_SOURCE.VIDEO_LINK}
                  control={<Radio />}
                  label="Video Link"
                />
                <FormControlLabel
                  value={INVITES_VIDEO_SOURCE.VIDEO_FILE}
                  control={<Radio />}
                  label="Upload Video"
                />
              </RadioGroup>
            </FormControl>
            {formik.values.videoSource === INVITES_VIDEO_SOURCE.VIDEO_LINK ? (
              <TextField
                name="videoUrl"
                label="Video Url"
                value={formik.values.videoUrl}
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                helperText={
                  (formik.touched.videoUrl && formik.errors.videoUrl) ||
                  "Only youtube, vimeo, daily Motion and direct video links accepted."
                }
                error={formik.touched.videoUrl && Boolean(formik.errors.videoUrl)}
              />
            ) : (
              <>
                <Button
                  css={styles.uploadButton}
                  variant="contained"
                  component="label"
                  startIcon={<CloudUpload />}
                >
                  {formik.values.videoFile ? formik.values.videoFile.name : "Upload Video"}
                  <input
                    accept="video/*"
                    type="file"
                    name="videoFile"
                    hidden
                    onChange={handleVideoUpload}
                  />
                </Button>
                {formik.touched.videoFile && formik.errors.videoFile && (
                  <Typography textAlign="center" variant="p6" color="error">
                    {formik.errors.videoFile}
                  </Typography>
                )}
              </>
            )}
          </>
        )}
        <Autocomplete
          options={weddingThemes}
          getOptionLabel={(option) => capitalize(option.label)}
          onChange={(event, value) => {
            formik.setFieldValue("weddingThemeId", value ? value?.id : "");
          }}
          value={
            weddingThemes.find((wedTheme) => wedTheme.id === formik.values.weddingThemeId) || null
          }
          onBlur={() => formik.setFieldTouched("weddingThemeId", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="weddingThemeId"
              name="weddingThemeId"
              label="Select Wedding Theme"
              error={formik.touched.weddingThemeId && Boolean(formik.errors.weddingThemeId)}
              helperText={formik.touched.weddingThemeId && formik.errors.weddingThemeId}
            />
          )}
        />

        <Autocomplete
          options={weddingCultures}
          getOptionLabel={(option) => capitalize(option.label)}
          onChange={(event, value) => {
            formik.setFieldValue("weddingCultureId", value ? value.id : "");
          }}
          value={
            weddingCultures.find(
              (wedCulture) => wedCulture.id === formik.values.weddingCultureId
            ) || null
          }
          onBlur={() => formik.setFieldTouched("weddingCultureId", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="weddingCultureId"
              name="weddingCultureId"
              label="Select Wedding Culture"
              error={formik.touched.weddingCultureId && Boolean(formik.errors.weddingCultureId)}
              helperText={formik.touched.weddingCultureId && formik.errors.weddingCultureId}
            />
          )}
        />

        <TextField
          name="title"
          label="Title"
          value={formik.values.title}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          helperText={formik.touched.title && formik.errors.title}
          error={formik.touched.title && Boolean(formik.errors.title)}
        />
        <TextField
          multiline
          minRows={3}
          name="description"
          label="Description"
          value={formik.values.description}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          helperText={formik.touched.description && formik.errors.description}
          error={formik.touched.description && Boolean(formik.errors.description)}
        />
        <TextField
          type="number"
          name="price"
          label="Price"
          value={formik.values.price}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          helperText={formik.touched.price && formik.errors.price}
          error={formik.touched.price && Boolean(formik.errors.price)}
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
        {formik.values.inviteType && (
          <Box>
            <Stack direction="row" mb={1} alignItems="center">
              <StyledPara opacity="0.5">Invites Images Preview&nbsp;</StyledPara>
              <StyledPara opacity="0.5" variant="p6">
                (Recommended Size : 500px400px)
              </StyledPara>
            </Stack>

            <ImageList css={styles.imageListWrapper} cols={3} rowHeight={200} gap={16}>
              {imagesList.map((item) => (
                <ImageListItem key={item.id} css={styles.imageListItem}>
                  <img src={item.src} alt={item._id} loading="lazy" />
                  <Stack direction="row" justifyContent="flex-end" p={0.5} css={styles.iconWrapper}>
                    <IconButton color="inherit" onClick={() => handleDelete(item)}>
                      <Delete />
                    </IconButton>
                  </Stack>
                </ImageListItem>
              ))}

              <ImageListItem css={styles.addImageListItem}>
                <StyledButton
                  btnBg={COLORS.NEUTRAL[100]}
                  onClick={() => uploadInputRef.current.click()}
                >
                  <input
                    ref={uploadInputRef}
                    accept="image/*"
                    type="file"
                    hidden
                    multiple
                    onChange={handleFileDataUploading}
                  />
                  <AddAPhoto fontSize="large" />
                </StyledButton>
              </ImageListItem>
            </ImageList>
            {formik.touched.fileData && Boolean(formik.errors.fileData) && (
              <StyledPara variant="p6" color={COLORS.ERROR.main} mt={1}>
                {formik.touched.fileData && formik.errors.fileData}
              </StyledPara>
            )}
          </Box>
        )}
      </Stack>
      <Stack direction="row" justifyContent="space-between" pt={4} pb={1}>
        <Button variant="outlined" onClick={handleClose}>
          Close
        </Button>
        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </Stack>
      {isOpen && <Loading isOpen={isLoading} />}
    </StyledModal>
  );
}

export default AddAdminInviteModal;
