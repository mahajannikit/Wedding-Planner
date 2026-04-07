import VendorPanelPersonalInfo from "@src/components/Vendor/VendorPanel/VendorPanelPersonalInfo/VendorPanelPersonalInfo";
import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import Head from "next/head";
import { parseCookies } from "nookies";
import { getVendorAllDataAPI } from "@src/services/api/siteGlobal.service";

import { wrapper } from "@src/store";
import { loadVendorData } from "@src/store/slices/vendorsData.slice";
import { getAllReviews } from "@src/services/api/reviews.services";

export const getServerSideProps = wrapper.getServerSideProps((store) => async ({ req }) => {
  const cookies = parseCookies({ req });
  const { token, userId, vendorCategoryId, vendorSubCategoryIds } = cookies;

  const subCategories = JSON.parse(vendorSubCategoryIds || null);
  const categoryId = JSON.parse(vendorCategoryId || null);
  let vendorCategoryIds = [];
  if (subCategories !== null || categoryId !== null) {
    vendorCategoryIds = [...subCategories, categoryId];
  }
  const props = {
    error: null,
  };

  const reviews = {
    data: [],
    totalCount: 0,
    averageRating: 0,
  };

  if (token && userId && vendorCategoryId) {
    const responses = await Promise.all([
      getVendorAllDataAPI({
        userId: JSON.parse(userId),
        vendorCategoryId: vendorCategoryIds,
      }),
      getAllReviews({
        vendorId: JSON.parse(userId),
        limit: 10,
      }),
    ]);

    const hasError = responses?.some((response) => response.code === false);

    if (hasError) {
      const errorResponse = responses.find((response) => response.code === false);
      props.error = JSON.stringify(errorResponse);
      return {
        props,
      };
    }

    if (responses[3]?.result) {
      reviews.data = responses[3]?.result?.data || [];
      reviews.totalCount = responses[3]?.result?.totalCount || 0;
      reviews.averageRating = responses[3]?.result?.averageRating || 0;
    }

    if (responses[0]?.result) {
      const storeData = {
        ...responses[0]?.result,
        reviews,
      };
      store.dispatch(loadVendorData(storeData));
    }

    return { props };
  }
  return {
    props: {
      error: JSON.stringify(new Error("UserData not found")),
    },
  };
});
function VendorPersonalInfoPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Personal Info</title>
      </Head>
      <VendorPanelPersonalInfo {...props} />
    </>
  );
}

VendorPersonalInfoPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default VendorPersonalInfoPage;
