import VendorListingContainer from "@src/components/Vendor/VendorListing/VendorListingContainer/VendorListing.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAllVendors } from "@src/services/api/users.service";
import { wrapper } from "@src/store";
import { generateSlug } from "@src/utils/generate.utils";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

export const getServerSideProps = wrapper.getServerSideProps((store) => async (context) => {
  const { vendorCategories } = store.getState().siteGlobals;

  const { params } = context;

  if (!params.vendorCategory || params?.vendorCategory?.length === 0) {
    return {
      redirect: {
        destination: "/vendor",
        permanent: false,
      },
    };
  }

  const mainCategory = params?.vendorCategory?.length > 0 && params?.vendorCategory[0];
  const mainCategorySlug = generateSlug(mainCategory);

  const mainCategoryData = vendorCategories.find((item) =>
    item.categorySlug.includes(mainCategorySlug)
  );

  const subCategory = params?.vendorCategory?.length > 0 && params?.vendorCategory[1];
  const subCatSlug = generateSlug(mainCategory, subCategory);
  let subCategoryData = null;

  if (subCategory && subCatSlug) {
    subCategoryData = mainCategoryData?.subCategory.find((item) =>
      item.subCategorySlug.includes(subCatSlug)
    );
  }

  const response = await getAllVendors({
    queryParams: {
      page: 1,
      limit: 10,
    },
    body: {
      activeStatus: "active",
      isSubscriptionActive: true,
      ...(mainCategoryData && !subCategoryData?._id ? { categories: [mainCategoryData._id] } : {}),
      ...(subCategoryData?._id ? { subCategories: [subCategoryData._id] } : {}),
    },
  });

  if (response?.code) {
    return {
      props: {
        vendorCategory: mainCategorySlug || "vendor-category",
        vendorSubCategory: subCatSlug || null,
        vendors: response?.result?.data || [],
        totalCount: response?.result?.totalCount || 0,
      },
    };
  }

  return {
    props: {
      vendorCategory: mainCategorySlug || "vendor-category",
      vendorSubCategory: subCatSlug || null,
      vendors: [],
      totalCount: 0,
    },
  };
});

function VendorListsByVendorCategoryPage({
  vendorCategory,
  vendorSubCategory,
  totalCount,
  vendors,
}) {
  const router = useRouter();

  useEffect(() => {
    if (!vendorCategory) {
      router.push("/vendor");
    }
  }, [router, vendorCategory]);
  return (
    <>
      <Head>
        <title>Vendors - {vendorCategory || vendorSubCategory}</title>
      </Head>
      <VendorListingContainer
        vendorCategory={vendorCategory}
        vendorSubCategory={vendorSubCategory}
        totalCount={totalCount}
        vendors={vendors}
      />
    </>
  );
}

VendorListsByVendorCategoryPage.getLayout = (page) => (
  <UserLayoutContainer>{page}</UserLayoutContainer>
);

export default VendorListsByVendorCategoryPage;
