import Head from "next/head";
import { getAllReviews } from "@src/services/api/reviews.services";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import VendorDetailsAllReviews from "@src/components/Vendor/VendorDetails/VendorDetailsAllReviews/VendorDetailsAllReviews";

export const getServerSideProps = async (context) => {
  const { params } = context;

  if (params.vendorName) {
    const response = await getAllReviews({
      vendorSlug: params.vendorName,
      limit: 10,
    });
    if (response?.code) {
      return {
        props: {
          vendorSlug: params.vendorName,
          reviews: response?.result?.data || [],
          totalCount: response?.result?.totalCount || 0,
          averageRating: response?.result?.averageRating || [],
          reviewDistribution: response?.result?.reviewDistribution || [],
          error: null,
        },
      };
    }
    return {
      props: {
        vendorSlug: params.vendorName,
        reviews: [],
        totalCount: 0,
        averageRating: [],
        reviewDistribution: [],
        error: response,
      },
    };
  }

  return {
    props: {
      vendorSlug: "",
      reviews: [],
      totalCount: 0,
      averageRating: [],
      reviewDistribution: [],
      error: new Error("Vendor not found"),
    },
  };
};

function VendorAllReviewsPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Reviews</title>
      </Head>
      <VendorDetailsAllReviews {...props} />
    </>
  );
}

VendorAllReviewsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default VendorAllReviewsPage;
