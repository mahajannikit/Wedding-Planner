import AllVendorCategoriesContainer from "@src/components/Vendor/AllVendorCategories/AllVendorCategoriesContainer/AllVendorCategories.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAllVendors } from "@src/services/api/users.service";
import { wrapper } from "@src/store";
import Head from "next/head";

export const getServerSideProps = wrapper.getServerSideProps((store) => async () => {
  const {
    siteGlobals: { vendorCategories },
  } = store.getState();

  const onlyFeaturedVendorCategoriesIds = vendorCategories
    .filter((item) => item.isFeatured)
    .map((item) => item._id);

  const props = {
    allVendors: [],
    topVendors: [],
    totalCount: 0,
    error: null,
  };

  const response = await getAllVendors({
    body: {
      activeStatus: "active",
      isSubscriptionActive: true,
      isFeatured: true,
      categories: onlyFeaturedVendorCategoriesIds,
    },
  });

  if (!response?.code) {
    props.error = response;
    return { props };
  }

  props.allVendors = response?.result?.data || [];
  props.totalCount = response?.result?.totalCount || 0;

  const topVendors = await getAllVendors({
    queryParams: {
      limit: 5,
      sortOn: "views",
    },
    body: {
      activeStatus: "active",
      isSubscriptionActive: true,
      isFeatured: true,
    },
  });

  if (!topVendors?.code) {
    props.error = response;
    return { props };
  }

  props.topVendors = topVendors?.result?.data || [];

  return { props };
});

function VendorsPage(props) {
  return (
    <>
      <Head>
        <title>Vendors</title>
      </Head>
      <AllVendorCategoriesContainer {...props} />
    </>
  );
}

VendorsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default VendorsPage;
