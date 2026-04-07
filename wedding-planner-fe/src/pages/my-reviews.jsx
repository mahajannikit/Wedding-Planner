import MyReviewsContainer from "@src/components/MyReviews/MyReviews.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAllReviews } from "@src/services/api/reviews.services";
import Head from "next/head";
import { parseCookies } from "nookies";

export const getServerSideProps = async (context) => {
  const { req } = context;
  const cookies = parseCookies({ req });
  const { userId } = cookies;

  const response = await getAllReviews({
    userId: JSON.parse(userId),
    limit: 10,
  });
  if (response?.code) {
    return {
      props: {
        reviewsData: response?.result?.data || [],
        totalCount: response?.result?.totalCount || 0,
        error: null,
      },
    };
  }
  return {
    props: {
      reviewsData: [],
      totalCount: 0,
      error: response,
    },
  };
};

function MyReviewsPage(props) {
  return (
    <>
      <Head>
        <title>My Reviews</title>
      </Head>
      <MyReviewsContainer {...props} />
    </>
  );
}
MyReviewsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;
export default MyReviewsPage;
