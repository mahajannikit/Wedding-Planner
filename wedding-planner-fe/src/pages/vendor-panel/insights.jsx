/* eslint-disable no-plusplus */
import VendorPanelOverview from "@src/components/Vendor/VendorPanel/VendorPanelOverview/VendorPanelOverview";
import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import { getVendorAllDataAPI } from "@src/services/api/siteGlobal.service";
import {
  getVendorDasboardGraph,
  getVendorDashboardData,
} from "@src/services/api/dashboard.service";
import { wrapper } from "@src/store";
import Head from "next/head";
import { parseCookies } from "nookies";
import { getAllReviews } from "@src/services/api/reviews.services";

export const getServerSideProps = wrapper.getServerSideProps(() => async ({ req }) => {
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
    dashboardData: null,
    dashboardGraphData: null,
  };

  if (token && userId && vendorCategoryId) {
    const responses = await Promise.all([
      getVendorAllDataAPI({
        userId: JSON.parse(userId),
        vendorCategoryId: vendorCategoryIds,
      }),
      getVendorDashboardData(token),
      getVendorDasboardGraph({ token, filter: "week" }),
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

    if (responses[1]) {
      // your vendor dashboard data
      props.dashboardData = responses[1]?.result[0] ? responses[1]?.result[0] : [];
    }
    if (responses[2]) {
      // your vendor dashboard graph data
      props.dashboardGraphData = responses[2]?.result;
    }

    return { props };
  }
  return {
    props: {
      error: JSON.stringify(new Error("UserData not found")),
    },
  };
});

function VendorDashboardPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Home</title>
      </Head>
      <VendorPanelOverview {...props} />
    </>
  );
}

VendorDashboardPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default VendorDashboardPage;
