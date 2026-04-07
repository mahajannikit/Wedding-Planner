/* eslint-disable indent */
import { useCallback, useEffect, useState } from "react";
import * as Yup from "yup";
import {
  Typography,
  TextField,
  Stack,
  Autocomplete,
  Chip,
  Box,
  Button,
  Divider,
  Collapse,
  Card,
  CardContent,
  CardActions,
  IconButton,
} from "@mui/material";
import { useFormik } from "formik";
import { useSelector } from "react-redux";
import {
  selectCities,
  selectWeddingCultures,
  selectWeddingThemes,
} from "@src/store/slices/siteGlobals";
import { useAllTags } from "@src/hooks/useReduxData";
import QuillEditor from "@src/components/Global/QuillEditor/QuillEditor";
import Loading from "@src/components/Global/Loading/Loading";
import { urlToFileObj } from "@src/utils/fetchUrl";
import moment from "moment";
import ErrorService from "@src/services/errorService";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { AddCircleOutline, Close, CloudUpload, Delete } from "@mui/icons-material";
import { deleteImage, uploadImage } from "@src/services/api/uploads.service";
import { capitalize, transformImagePath } from "@src/utils/commonFn";
import { generateRandomKey } from "@src/utils/generate.utils";
import InfiniteAutoComplete from "@src/components/Global/InfiniteAutoComplete/InfiniteAutoComplete";
import { getAllVendors } from "@src/services/api/users.service";

import StyledModal from "../Modal/Modal";
import UploadBox from "../Common/UploadBox/UploadBox";
import { styles } from "./adminWeddingTale.styles";
import { findDifferences } from "./AdminWeddingTales";

// Schema for the album

const validationSchema = Yup.object({
  title: Yup.string()
    .matches(/^[a-zA-Z0-9\s]+$/, "No special characters allowed")
    .required("Title is required"),
  weddingThemeId: Yup.string().required("wedding theme is required").nonNullable(),
  weddingCultureId: Yup.string().required("wedding culture is required").nonNullable(),
  groomName: Yup.string().required("Groom name is required"),
  brideName: Yup.string().required("Bride name is required"),
  taggedVendors: Yup.array().of(Yup.string()),
  weddingCity: Yup.string().required("wedding City is required"),
  weddingDate: Yup.string().required("Please specify the wedding date"),
  thumbnail: Yup.mixed()
    .test(
      "fileSize",
      "File too large",
      (value) => !value || (value && value.size <= 1024 * 1024 * 3)
    )
    .test(
      "fileType",
      "Unsupported file format",
      (value) => !value || (value && ["image/jpeg", "image/png", "image/gif"].includes(value.type))
    )
    .required("Thumbnail image is required"),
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
  albums: Yup.lazy((obj) =>
    Yup.object(
      Object.keys(obj).reduce((acc, key) => {
        acc[key] = Yup.array()
          .of(Yup.string())
          .min(1, `The ${key} array must contain at least one image URL`);
        return acc;
      }, {})
    ).test(
      "has-keys",
      "The album object must have at least one key",
      (value) => Object.keys(value).length > 0
    )
  ),
});

const albumFormValidationSchema = Yup.object({
  albumName: Yup.string().required("album name is required"),
  images: Yup.array()
    .of(
      Yup.mixed()
        .test(
          "fileSize",
          "File too large",
          (value) => !value || (value && value.size <= 1024 * 1024 * 10)
        )
        .test(
          "fileType",
          "Unsupported file format",
          (value) =>
            !value || (value && ["image/jpeg", "image/png", "image/gif"].includes(value.type))
        )
    )
    .min(1, "Please upload at least one image"),
});

function AdminWeddingTaleModal({
  isOpen,
  handleClose,
  initialData = {},
  modalTitle,
  handleModalSubmit,
  isLoading,
  vendorsData,
}) {
  const [openAddAlbum, setOpenAddAlbum] = useState(false);
  const [imagesToBeDeleted, setImagesToBeDeleted] = useState([]);
  const allTags = useAllTags();
  const weddingThemes = useSelector(selectWeddingThemes);
  const weddingCulture = useSelector(selectWeddingCultures);
  const cities = useSelector(selectCities);

  const formik = useFormik({
    initialValues: {
      title: initialData?.title || "",
      groomName: initialData?.groomName || "",
      brideName: initialData?.brideName || "",
      weddingThemeId: initialData?.weddingThemeId || "",
      weddingCultureId: initialData?.weddingCultureId || "",
      taggedVendors: initialData?.taggedVendors || [],
      weddingCity: initialData?.weddingCity || "",
      weddingDate: initialData?.weddingDate || null,
      tags: initialData?.tags || [],
      description: initialData?.description || "",
      banner: null,
      thumbnail: null,
      albums: initialData?.imagesByAlbum || {},
    },
    validationSchema,
    onSubmit: () => {},
  });

  const formik2 = useFormik({
    initialValues: {
      albumName: "",
      images: [],
    },
    validationSchema: albumFormValidationSchema,
    onSubmit: () => {},
  });

  // @Fetch and set file objects from URLs
  useEffect(() => {
    (async () => {
      if (initialData?.banner && formik.values.banner === null) {
        const file = await urlToFileObj(initialData.banner);
        formik.setFieldValue("banner", file);
      }
      if (initialData?.thumbnail && formik.values.thumbnail === null) {
        const file = await urlToFileObj(initialData.thumbnail);
        formik.setFieldValue("thumbnail", file);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  const handleFileDataUploading = (e, forFormik2 = false) => {
    const files = e.target.files
      ? (forFormik2 && Array.from(e.target.files)) || e.target.files[0]
      : null;
    if (forFormik2) {
      formik2.setFieldValue(e.target.name, files);
    } else {
      formik.setFieldValue(e.target.name, files);
    }
  };

  const handleDescriptionChange = (html) => {
    formik.setFieldValue("description", html);
  };

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      formik.setTouched(
        {
          albums: true,
          banner: true,
          thumbnail: true,
          groomName: true,
          brideName: true,
          description: true,
          weddingThemeId: true,
          weddingCultureId: true,
          weddingCity: true,
          taggedVendors: true,
          tags: true,
          title: true,
          weddingDate: true,
        },
        false
      );

      formik.validateForm().then(async (errors) => {
        if (formik.isValid && Object.keys(errors).length === 0) {
          const result = await handleModalSubmit({
            ...formik.values,
            imagesToBeDeleted,
          });
          if (result) {
            handleClose();
          }
        } else {
          ErrorService.sendWarnMessage("Please full up the form correctly");
        }
      });
    },
    [formik, handleClose, handleModalSubmit, imagesToBeDeleted]
  );

  const handleModalClose = async () => {
    let data = {};
    if (initialData?.imagesByAlbum) {
      data = findDifferences(initialData?.imagesByAlbum, formik.values?.albums);
    } else {
      data = formik.values.albums;
    }
    if (Object.keys(data)?.length) {
      const deleteImg = [];
      Object.keys(data).forEach((albumName) => {
        (data[albumName] || []).forEach((img) => {
          deleteImg.push(img);
        });
      });

      await deleteImage({
        deleteFilePaths: deleteImg,
      });
    }

    formik.resetForm();
    handleClose();
  };

  const handleAddAlbum = () => {
    setOpenAddAlbum(true);
  };

  const handleAddAlbumFormClose = () => {
    formik2.resetForm();
    setOpenAddAlbum(false);
  };

  const handleSaveAddAlbum = (e) => {
    e.stopPropagation();
    e.preventDefault();

    formik2.setTouched(
      {
        albumName: true,
        images: true,
      },
      false
    );

    formik2.validateForm().then(async (errors) => {
      if (formik2.isValid && Object.keys(errors).length === 0) {
        const formData = new FormData();
        formik2.values.images.forEach((file) => formData.append("image", file));
        const result = await uploadImage(formData);
        if (result) {
          const albumObj = {
            ...formik.values.albums,
            [formik2.values.albumName]: result?.fileUrls,
          };
          formik.setFieldValue("albums", albumObj);
          formik2.resetForm();
          setOpenAddAlbum(false);
        }
      } else {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      }
    });
  };

  const handleRemoveAlbum = async (albumName) => {
    const temp = { ...formik.values.albums };
    delete temp[albumName];
    const currentAssetArl = [...(formik.values.albums[albumName] || [])];
    if (currentAssetArl?.length) {
      await deleteImage({
        deleteFilePaths: currentAssetArl,
      });
    }
    setImagesToBeDeleted([...imagesToBeDeleted, ...currentAssetArl]);
    formik.setFieldValue("albums", temp);
  };

  const deleteImageFromAlbum = async (albumName, imgPath) => {
    const albums = { ...formik.values.albums };
    let imagesOfAlbums = [...(albums[albumName] || [])];
    imagesOfAlbums = imagesOfAlbums.filter((path) => path !== imgPath);

    albums[albumName] = imagesOfAlbums;

    await deleteImage({
      deleteFilePaths: [imgPath],
    });
    setImagesToBeDeleted([...imagesToBeDeleted, imgPath]);
    if (albums[albumName].length === 0) {
      delete albums[albumName];
    }
    formik.setFieldValue("albums", albums);
  };

  const dataFetchFn = useCallback(
    (pageParam, searchTerm) =>
      getAllVendors({
        queryParams: {
          page: pageParam,
          limit: 10,
          searchTerm: searchTerm.trim()?.length ? searchTerm : null,
        },
        body: {
          activeStatus: "active",
          isSubscriptionActive: true,
        },
      }),
    []
  );

  const handleTaggedVendorAutoComplete = useCallback(
    (event, value) => {
      event.stopPropagation();
      formik.setFieldValue(
        "taggedVendors",
        value.map((item) => item._id)
      );
    },
    [formik]
  );

  const taggedVendorAutoCompleteValueGetter = (data) =>
    data.filter((sc) => formik.values.taggedVendors.includes(sc._id)) || null;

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
          recommendedSize="1920 x 1080 px(Landscape)"
          error={formik.touched.banner && formik.errors.banner}
        />
        <UploadBox
          inputName="thumbnail"
          fileData={formik.values.thumbnail}
          handleBannerChange={handleFileDataUploading}
          title="Click to upload thumbnail"
          recommendedSize="1080 x 1920 px(Portrait)"
          error={formik.touched.thumbnail && formik.errors.thumbnail}
        />
        <Divider />
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">Add Albums</Typography>
          <Button onClick={handleAddAlbum} startIcon={<AddCircleOutline />}>
            Add
          </Button>
        </Stack>
        {formik.touched.albums && Boolean(formik.errors.albums) && (
          <Typography variant="p6" color="error">
            {formik.errors.albums}
          </Typography>
        )}
        <Collapse in={openAddAlbum} timeout="auto" unmountOnExit>
          <Stack direction="column" rowGap={2} mb={2}>
            <TextField
              name="name"
              label="Name"
              value={formik2.values.albumName}
              onChange={(e) => {
                const value = e.target.value || "";
                formik2.setFieldValue("albumName", value.toLowerCase());
              }}
              error={formik2.touched?.albumName && Boolean(formik2.errors?.albumName)}
              helperText={formik2.touched?.albumName && formik2.errors?.albumName}
              fullWidth
            />
            <Button
              css={styles.uploadButton}
              variant="contained"
              component="label"
              startIcon={<CloudUpload />}
            >
              {formik2.values.images?.length
                ? `+${formik2.values.images.length} Uploaded`
                : "Upload Images"}
              <input
                multiple
                accept="image/*"
                type="file"
                name="images"
                hidden
                onChange={(e) => handleFileDataUploading(e, true)}
              />
            </Button>
            {formik2.touched.images && formik2.errors.images && (
              <Typography textAlign="center" variant="p6" color="error">
                {formik2.errors.images}
              </Typography>
            )}
            <Stack direction="row" justifyContent="flex-end" spacing={2}>
              <Button variant="outlined" size="small" onClick={handleAddAlbumFormClose}>
                Cancel
              </Button>
              <Button variant="contained" size="small" onClick={handleSaveAddAlbum}>
                Save
              </Button>
            </Stack>
          </Stack>
        </Collapse>
        <Divider />
        {Object.keys(formik.values.albums)?.map((album) => (
          <Card key={album.name} css={styles.cardWrapper}>
            <CardContent>
              <Typography variant="h6">{album}</Typography>
              <Stack direction="row" flexWrap="wrap" gap={1} mt={1}>
                {formik.values.albums[album]?.map((img) => (
                  <Box key={generateRandomKey()} css={styles.imgBox}>
                    <img src={transformImagePath(img)} alt="uploaded-img" />
                    <IconButton
                      color="error"
                      className="deleteImage"
                      onClick={() => deleteImageFromAlbum(album, img)}
                    >
                      <Close />
                    </IconButton>
                  </Box>
                ))}
              </Stack>
              {/* Display other subcategory details */}
            </CardContent>
            <CardActions>
              <IconButton color="error" onClick={() => handleRemoveAlbum(album)}>
                <Delete />
              </IconButton>
            </CardActions>
          </Card>
        ))}
        <TextField
          fullWidth
          id="title"
          name="title"
          label="Title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.title && Boolean(formik.errors.title)}
          helperText={formik.touched.title && formik.errors.title}
        />
        <TextField
          fullWidth
          id="groomName"
          name="groomName"
          label="Groom Name"
          value={formik.values.groomName}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          error={formik.touched.groomName && Boolean(formik.errors.groomName)}
          helperText={formik.touched.groomName && formik.errors.groomName}
        />
        <TextField
          fullWidth
          id="brideName"
          name="brideName"
          label="Bride Name"
          value={formik.values.brideName}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          error={formik.touched.brideName && Boolean(formik.errors.brideName)}
          helperText={formik.touched.brideName && formik.errors.brideName}
        />
        <DesktopDatePicker
          label="Wedding Date"
          inputFormat="MM/dd/yyyy"
          value={formik.values.weddingDate ? moment(formik.values.weddingDate, "DD/MM/YYYY") : null}
          onChange={(newValue) => {
            formik.setFieldValue("weddingDate", moment(newValue).format("DD/MM/YYYY"));
          }}
          slotProps={{
            textField: {
              fullWidth: "fullWidth",
              error: formik.touched.weddingDate && Boolean(formik.errors.weddingDate),
              helperText: formik.touched.weddingDate && formik.errors.weddingDate,
            },
          }}
        />
        <InfiniteAutoComplete
          isMulti
          queryKey="vendors"
          initialData={{
            pages: [
              {
                data: vendorsData?.data || [],
                totalCount: vendorsData?.totalCount || 0,
              },
            ],
            pageParams: [undefined],
          }}
          fetchDataFunction={dataFetchFn}
          dataNameKey="businessName"
          label="Select associated vendors"
          handleChange={handleTaggedVendorAutoComplete}
          valueGetter={taggedVendorAutoCompleteValueGetter}
          handleBlur={() => formik.setFieldTouched("taggedVendors", true)}
          error={formik.touched.taggedVendors && formik.errors.taggedVendors}
        />
        <Autocomplete
          options={cities}
          getOptionLabel={(option) => capitalize(option.name)}
          onChange={(event, value) => {
            formik.setFieldValue("weddingCity", value ? value._id : "");
          }}
          value={cities.find((city) => city._id === formik.values.weddingCity) || null}
          onBlur={() => formik.setFieldTouched("weddingCity", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="weddingCity"
              name="weddingCity"
              label="Select Wedding City"
              error={formik.touched.weddingCity && Boolean(formik.errors.weddingCity)}
              helperText={formik.touched.weddingCity && formik.errors.weddingCity}
            />
          )}
        />
        <Autocomplete
          options={weddingThemes}
          getOptionLabel={(option) => capitalize(option.categoryName)}
          onChange={(event, value) => {
            formik.setFieldValue("weddingThemeId", value ? value._id : "");
          }}
          value={
            weddingThemes.find((wedThemes) => wedThemes._id === formik.values.weddingThemeId) ||
            null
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
          options={weddingCulture}
          getOptionLabel={(option) => capitalize(option.categoryName)}
          onChange={(event, value) => {
            formik.setFieldValue("weddingCultureId", value ? value._id : "");
          }}
          value={
            weddingCulture.find(
              (wedCulture) => wedCulture._id === formik.values.weddingCultureId
            ) || null
          }
          onBlur={() => formik.setFieldTouched("weddingCultureId", true)}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              id="weddingCultureId"
              name="weddingCultureId"
              label="Select Wedding Theme"
              error={formik.touched.weddingCultureId && Boolean(formik.errors.weddingCultureId)}
              helperText={formik.touched.weddingCultureId && formik.errors.weddingCultureId}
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
            showImagesAndVideosOpt={false}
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
      <Loading isOpen={isLoading} />
    </StyledModal>
  );
}

export default AdminWeddingTaleModal;
