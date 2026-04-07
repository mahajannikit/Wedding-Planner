import { selectVendorCategories } from "@src/store/slices/siteGlobals";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export const useCategoriesAndSubCategories = (categorySlug, subCategorySlug) => {
  const vendorCategories = useSelector(selectVendorCategories);

  // @ Getting the main vendor category from category Slug
  const mainCategoryData =
    (vendorCategories || []).find((category) => category.categorySlug.includes(categorySlug)) || {};

  // @ Getting all the subCategories
  const allSubCategories = useMemo(() => {
    const temp = {};
    vendorCategories?.forEach((item) => {
      temp[item.categorySlug] = item?.subCategory?.map((subCat) => ({
        label: subCat.subCategoryName,
        description: subCat.subCategoryDescription,
        id: subCat._id,
        slug: subCat.subCategorySlug,
        banner: subCat?.subCategoryBanner,
        thumbnail: subCat?.subCategoryThumbnail,
      }));
    });
    return temp;
  }, [vendorCategories]);

  // @ getting subCategories of selected main category
  const subCategoryOfSelectedMainCategory = useMemo(
    () =>
      categorySlug && allSubCategories[`/${categorySlug}`]?.length > 0
        ? allSubCategories[`/${categorySlug}`]
        : null,
    [allSubCategories, categorySlug]
  );

  // @ Getting the selected sub category from the routes
  const subCategoryData = useMemo(
    () =>
      (subCategoryOfSelectedMainCategory || []).find((item) =>
        item.slug.includes(subCategorySlug)
      ) || {},
    [subCategoryOfSelectedMainCategory, subCategorySlug]
  );

  return {
    allVendorCategories: vendorCategories,
    allSubCategories,
    subCategoryOfSelectedMainCategory,
    mainCategoryData,
    subCategoryData,
  };
};
