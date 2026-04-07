import { Autocomplete, Button, Stack, TextField } from "@mui/material";
import React, { useMemo } from "react";

import { useSelector } from "react-redux";
import { useFormik } from "formik";
import { selectSiteGlobals } from "@src/store/slices/siteGlobals";
import HeroSection from "@src/components/Global/HeroSection/HeroSection";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import ErrorService from "@src/services/errorService";
import { capitalize } from "@src/utils/commonFn";

import { styles } from "./allVendorHeroSection.styles";

function AllVendorHeroSection() {
  const router = useRouter();
  const siteGlobals = useSelector(selectSiteGlobals);
  const formik = useFormik({
    initialValues: {
      category: "",
      subCategory: "",
    },
    onSubmit: () => {},
  });

  const { categories } = useMemo(
    () => ({
      categories: siteGlobals?.vendorCategories?.map((item) => ({
        label: item.categoryName,
        id: item._id,
      })),
    }),
    [siteGlobals?.vendorCategories]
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

  const handleSearch = () => {
    const catId = formik.values.category;
    const subCateId = formik.values.subCategory;
    const categoryData = categories.find((item) => item.id === catId);
    if (catId && subCateId) {
      const subCategoryData = (subCategories[catId] || []).find((item) => item.id === subCateId);

      router.push(`${ROUTES.VENDOR.INDEX}/${categoryData?.label}/${subCategoryData?.label}`);
    } else if (catId) {
      router.push(`${ROUTES.VENDOR.INDEX}/${categoryData?.label}`);
    } else {
      ErrorService.sendErrorMessage("Please select categories or sub-categories");
    }
  };

  return (
    <HeroSection
      title="We make Wedding Heart Knobs"
      titleHighlight="Wedding Heart"
      subTitle="Your Love Story, Perfectly Planned. Begin the journey to your dream celebration."
      caption="Search over 25K+ local professionals with review, pricing and availability."
    >
      <Stack
        width="100%"
        direction={{ sm: "row" }}
        gap={2}
        alignItems="center"
        justifyContent="center"
      >
        <Autocomplete
          css={styles.autoComplete}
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
              variant="filled"
              css={styles.textField}
            />
          )}
        />
        <Autocomplete
          css={styles.autoComplete}
          options={subCategories[formik.values.category] || []}
          getOptionLabel={(option) => capitalize(option.label)}
          onChange={(event, value) => {
            formik.setFieldValue("subCategory", value ? value.id : "");
          }}
          value={
            (subCategories[formik.values.category] || []).find(
              (category) => category.id === formik.values.subCategory
            ) || null
          }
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
              css={styles.textField}
            />
          )}
        />

        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Stack>
    </HeroSection>
  );
}

export default AllVendorHeroSection;
