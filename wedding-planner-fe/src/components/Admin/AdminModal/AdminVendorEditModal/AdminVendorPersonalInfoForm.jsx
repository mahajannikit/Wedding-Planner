import { useFormik } from "formik";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import * as yup from "yup";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import UserAvatar from "@src/components/Global/Mui/UserAvatar";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import moment from "moment";
import QuillEditor from "@src/components/Global/QuillEditor/QuillEditor";
import ErrorService from "@src/services/errorService";
import { capitalize, transformImagePath } from "@src/utils/commonFn";
import { styles } from "./adminModal.styles";

// Validation Schema for Personal Info

const nonEditableFields = [
  "profileImage",
  "businessName",
  "email",
  "phoneNumber",
  "state",
  "city",
  "isSubscriptionActive",
  "activeStatus",
  "subscriptionStartDate",
  "subscriptionEndDate",
  "isFeatured",
];

const getValidationSchema = (hideRequiredValues) => {
  const schemaFields = {
    businessName: yup.string().required("Business name is required"),
    email: yup.string().email("Enter a valid email").required("Email is required"),
    phoneNumber: yup.string().required("Phone number is required"),
    state: yup.string().required("State is required"),
    city: yup.string().required("City is required"),
    category: yup.string().required("Category is required"),
    subCategory: yup.array().min(1, "At least one sub-category is required"),
    websiteLink: yup
      .string()
      .nullable()
      .notRequired()
      .matches(
        /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/,
        "Enter a valid URL"
      ),
    facebookURL: yup
      .string()
      .nullable()
      .notRequired()
      .matches(
        /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/,
        "Enter a valid URL"
      ),
    igURL: yup
      .string()
      .nullable()
      .notRequired()
      .matches(
        /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/,
        "Enter a valid URL"
      ),
    youtubeURL: yup
      .string()
      .nullable()
      .notRequired()
      .matches(
        /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/,
        "Enter a valid URL"
      ),
    isFeatured: yup.boolean(),
    subscriptionStartDate: yup.date(),
    subscriptionEndDate: yup
      .date()
      .min(yup.ref("subscriptionStartDate"), "End date cannot be earlier than start date"),
  };

  if (hideRequiredValues) {
    nonEditableFields.forEach((item) => {
      delete schemaFields[item];
    });
  }

  return yup.object(schemaFields);
};

function AdminVendorPersonalInfoForm({
  initialData,
  handleSaveEdits,
  hideNonEditableFields,
  allDisabled,
}) {
  const [imagePreview, setImagePreview] = useState(() =>
    transformImagePath(initialData?.profileImage)
  );

  const getInitialValues = () => {
    const intValues = {
      profileImage: null,
      businessName: initialData?.businessName || "",
      contactPersonName: initialData?.contactPersonName || "",
      email: initialData?.email || "",
      phoneNumber: initialData?.phoneNumber || "",
      state: initialData?.state[0]?._id || "",
      city: initialData?.city[0]?._id || "",
      category: initialData?.category || "",
      subCategory: [...(initialData?.subCategory?.length > 0 ? initialData.subCategory : [])],
      isSubscriptionActive: initialData?.isSubscriptionActive ? "true" : "false",
      activeStatus: initialData?.activeStatus || "active",
      subscriptionStartDate: initialData?.subscriptionStartDate
        ? moment(initialData?.subscriptionStartDate).tz("Asia/Kolkata")
        : null,
      subscriptionEndDate: initialData?.subscriptionEndDate
        ? moment(initialData?.subscriptionEndDate).tz("Asia/Kolkata")
        : null,
      websiteLink: initialData?.websiteLink || "",
      facebookURL: initialData?.facebookURL || "",
      igURL: initialData?.igURL || "",
      youtubeURL: initialData?.youtubeURL || "",
      aboutVendor: initialData?.aboutVendor || "",
      exactAddress: initialData?.exactAddress || "",
      otherCities: initialData?.otherCities || [],
      isFeatured: initialData?.isFeatured || false,

      // Initialize other fields similarly
    };

    if (hideNonEditableFields) {
      nonEditableFields.forEach((item) => {
        delete intValues[item];
      });
    }

    return intValues;
  };

  const formik = useFormik({
    initialValues: getInitialValues(),
    validationSchema: getValidationSchema(hideNonEditableFields),
    onSubmit: () => {
      // Handle form submission
    },
  });

  const siteGlobals = useSelector(selectSiteGlobals);

  const { categories, states, allCities } = useMemo(
    () => ({
      categories: siteGlobals?.vendorCategories?.map((item) => ({
        label: item.categoryName,
        id: item._id,
      })),
      states: siteGlobals?.states?.map((item) => ({
        label: item.name,
        id: item._id,
      })),
      allCities: siteGlobals?.cities?.map((item) => ({
        label: item.name,
        id: item._id,
      })),
    }),
    [siteGlobals?.cities, siteGlobals?.states, siteGlobals?.vendorCategories]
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

  const handleAboutChange = (html) => {
    formik.setFieldValue("aboutVendor", html);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    formik.submitForm().then(() => {
      if (Object.keys(formik.errors).length !== 0) {
        ErrorService.sendWarnMessage("Please fill up the form correctly");
      } else if (Object.keys(formik.errors).length === 0) {
        handleSaveEdits(formik.values);
      }
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      formik.setFieldValue("profileImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Stack direction="column" spacing={2}>
      {!hideNonEditableFields && (
        <UserAvatar imagePreview={imagePreview} handleImageChange={handleImageChange} />
      )}

      {!hideNonEditableFields && (
        <>
          <TextField
            fullWidth
            name="businessName"
            label="Business Name"
            value={formik.values.businessName}
            onChange={formik.handleChange}
            error={formik.touched.businessName && Boolean(formik.errors.businessName)}
            helperText={formik.touched.businessName && formik.errors.businessName}
          />
          <TextField
            fullWidth
            id="email"
            name="email"
            label="Enter Email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            fullWidth
            id="number"
            name="number"
            label="Enter Number"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.number && Boolean(formik.errors.number)}
            helperText={formik.touched.number && formik.errors.number}
          />

          <Autocomplete
            options={categories}
            getOptionLabel={(option) => capitalize(option.label)}
            onChange={(event, value) => {
              formik.setFieldValue("category", value ? value.id : "");
            }}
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
              />
            )}
          />
        </>
      )}
      <Autocomplete
        disabled={hideNonEditableFields}
        multiple
        options={subCategories[formik.values.category] || []}
        getOptionLabel={(option) => capitalize(option?.label || "")}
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
          />
        )}
        isOptionEqualToValue={(option, value) => option.id === value.id}
      />
      {!hideNonEditableFields && (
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
              />
            )}
          />
          <Autocomplete
            options={cities[formik.values.state] || []}
            getOptionLabel={(option) => capitalize(option.label)}
            onChange={(event, value) => {
              formik.setFieldValue("city", value ? value.id : "");
            }}
            onBlur={() => formik.setFieldTouched("city", true)}
            value={
              (cities[formik.values.state] || []).find((city) => city.id === formik.values.city) ||
              null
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
              />
            )}
          />
          <TextField
            select
            label="Active Status"
            name="activeStatus"
            value={formik.values.activeStatus}
            onChange={formik.handleChange}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>

          <FormControlLabel
            control={
              <Checkbox
                id="isFeatured"
                name="isFeatured"
                checked={formik.values.isFeatured}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            }
            label="Is featured"
          />

          <Divider />
          <Typography variant="p5" color="primary">
            Additional Details
          </Typography>
        </>
      )}

      <TextField
        disabled={allDisabled}
        fullWidth
        name="contactPersonName"
        label="Contact Person Name"
        value={formik.values.contactPersonName}
        onChange={formik.handleChange}
      />
      {!hideNonEditableFields && (
        <>
          <TextField
            select
            label="Subscription Status"
            name="isSubscriptionActive"
            value={formik.values.isSubscriptionActive}
            onChange={formik.handleChange}
          >
            <MenuItem value="true">Active</MenuItem>
            <MenuItem value="false">Inactive</MenuItem>
          </TextField>
          <DesktopDatePicker
            minDate={moment()}
            label="Subscription Start Date"
            inputFormat="MM/dd/yyyy"
            value={formik.values.subscriptionStartDate}
            onChange={(newValue) => {
              formik.setFieldValue("subscriptionStartDate", newValue);
            }}
            renderInput={(params) => <TextField {...params} />}
          />
          <DesktopDatePicker
            minDate={moment()}
            label="Subscription End Date"
            inputFormat="MM/dd/yyyy"
            value={formik.values.subscriptionEndDate}
            onChange={(newValue) => {
              formik.setFieldValue("subscriptionEndDate", newValue);
            }}
            renderInput={(params) => (
              <TextField {...params} name="subscriptionEndDate" onBlur={formik.handleBlur} />
            )}
          />
          {Boolean(formik.values.subscriptionEndDate && formik.errors.subscriptionEndDate) && (
            <Typography variant="p6" color="error" px={2}>
              {formik.errors.subscriptionEndDate}
            </Typography>
          )}
        </>
      )}

      <TextField
        disabled={allDisabled}
        fullWidth
        name="websiteLink"
        label="Website Link"
        value={formik.values.websiteLink}
        onChange={formik.handleChange}
        error={formik.touched.websiteLink && Boolean(formik.errors.websiteLink)}
        helperText={formik.touched.websiteLink && formik.errors.websiteLink}
      />
      <TextField
        disabled={allDisabled}
        fullWidth
        name="facebookURL"
        label="Facebook Url"
        value={formik.values.facebookURL}
        onChange={formik.handleChange}
        error={formik.touched.facebookURL && Boolean(formik.errors.facebookURL)}
        helperText={formik.touched.facebookURL && formik.errors.facebookURL}
      />
      <TextField
        disabled={allDisabled}
        fullWidth
        name="igURL"
        label="IG Url"
        value={formik.values.igURL}
        onChange={formik.handleChange}
        error={formik.touched.igURL && Boolean(formik.errors.igURL)}
        helperText={formik.touched.igURL && formik.errors.igURL}
      />
      <TextField
        disabled={allDisabled}
        fullWidth
        name="youtubeURL"
        label="youtube Url"
        value={formik.values.youtubeURL}
        onChange={formik.handleChange}
        error={formik.touched.websiteLink && Boolean(formik.errors.youtubeURL)}
        helperText={formik.touched.youtubeURL && formik.errors.youtubeURL}
      />

      <TextField
        disabled={allDisabled}
        fullWidth
        multiline
        name="exactAddress"
        label="Exact Address"
        value={formik.values.exactAddress}
        onChange={formik.handleChange}
      />
      <Autocomplete
        disabled={allDisabled}
        multiple
        options={allCities || []}
        getOptionLabel={(option) => capitalize(option.label)}
        onChange={(event, value) => {
          formik.setFieldValue(
            "otherCities",
            value.map((item) => item.id)
          );
        }}
        value={allCities.filter((sc) => formik.values.otherCities.includes(sc.id))}
        renderInput={(params) => (
          <TextField
            {...params}
            fullWidth
            id="otherCities"
            name="otherCities"
            label="Select Other Cities"
          />
        )}
        isOptionEqualToValue={(option, value) => option.id === value.id}
      />
      <Box
        css={[styles.aboutMeWrapper, allDisabled && styles.aboutMeWrapperDisabled]}
        className="add-review"
      >
        <QuillEditor
          disabled={allDisabled}
          editorHtml={formik.values.aboutVendor}
          handleChange={handleAboutChange}
          containerClassName=".add-review"
          placeholder="About Me"
          showImagesAndVideosOpt={false}
        />
      </Box>
      <Stack direction="row" justifyContent="flex-end" pt={2}>
        <Button fullWidth variant="contained" type="submit" onClick={handleSubmit}>
          Save Edits
        </Button>
      </Stack>
    </Stack>
  );
}

export default AdminVendorPersonalInfoForm;
