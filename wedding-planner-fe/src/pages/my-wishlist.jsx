import MyWishlistContainer from "@src/components/MyWishlist/MyWishlist.container";
import UserLayoutWithAuth from "@src/layouts/UserLayout/UserLayoutwithAuth";
import { getAllWishlist } from "@src/services/api/wishlistService";
import Head from "next/head";
import { parseCookies } from "nookies";

export async function getServerSideProps(context) {
  const { req } = context;
  const { token } = parseCookies({ req });
  const props = {
    error:null,
    vendorData: null,
    blogData: null,
    inviteData: null,
    weddingTaleData: null,
  };
  const responses = await Promise.all([
    getAllWishlist({
      params: {
        limit: 10,
        page: 1,
        itemType: "vendor",
      },
      token,
    }),
    getAllWishlist({
      params: {
        limit: 10,
        page: 1,
        itemType: "invite",
      },
      token,
    }),
    getAllWishlist({
      params: {
        limit: 10,
        page: 1,
        itemType: "blog",
      },
      token,
    }),
    getAllWishlist({
      params: {
        limit: 10,
        page: 1,
        itemType: "realWedding",
      },
      token,
    }),
  ]);
  const hasError = responses?.some((response) => response.code === false);
  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    props.error = errorResponse;
    return {
      props,
    };
  }
  if (responses[0]?.code) {
    props.vendorData = responses[0]?.result;
  }
  if (responses[1]?.code) {
    props.inviteData = responses[1]?.result;
  }
  if (responses[2]?.code) {
    props.blogData = responses[2]?.result;
  }
  if (responses[3]?.code) {
    props.weddingTaleData = responses[3]?.result;
  }
  return { props };
}
function WishlistPage(props) {
  return (
    <>
      <Head>
        <title>My Wishlist</title>
      </Head>
      <MyWishlistContainer {...props} />
    </>
  );
}

WishlistPage.getLayout = (page) => <UserLayoutWithAuth>{page}</UserLayoutWithAuth>;

export default WishlistPage;
