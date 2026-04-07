import VendorPanelReviews from "@src/components/Vendor/VendorPanel/VendorPanelReviews/VendorPanelReviews";
import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import Head from "next/head";
import { parseCookies } from "nookies";
import { getAllReviews } from "@src/services/api/reviews.services";

export const getServerSideProps = async ({ req }) => {
  const cookies = parseCookies({ req });
  const { userId } = cookies;

  if (userId) {
    const response = await getAllReviews({
      vendorId: userId ? JSON.parse(userId) : "",
      limit: 10,
    });
    if (response?.code) {
      return {
        props: {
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
      reviews: [],
      totalCount: 0,
      averageRating: [],
      reviewDistribution: [],
      error: JSON.stringify(new Error("Vendor not found")),
    },
  };
};

function VendorReviewsPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Reviews</title>
      </Head>
      <VendorPanelReviews {...props} />
    </>
  );
}

VendorReviewsPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default VendorReviewsPage;
