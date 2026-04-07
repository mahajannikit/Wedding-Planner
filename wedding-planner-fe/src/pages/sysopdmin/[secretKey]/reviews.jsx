import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import AdminReviewsPage from "@src/components/Admin/AdminReviews/AdminReviews";
import { getAllReviews } from "@src/services/api/reviews.services";
import Head from "next/head";

export async function getServerSideProps() {
  const response = await getAllReviews({
    limit: 10,
  });
  if (!response?.code) {
    return {
      props: {
        reviews: [],
        error: response,
      },
    };
  }
  return {
    props: {
      reviews: response?.result?.data || [],
      totalCount: response?.result?.totalCount || [],
      error: null,
    },
  };
}

function ReviewsPage(props) {
  return (
    <>
      <Head>Admin | Reviews</Head>
      <AdminReviewsPage {...props} />
    </>
  );
}

ReviewsPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;
export default ReviewsPage;
