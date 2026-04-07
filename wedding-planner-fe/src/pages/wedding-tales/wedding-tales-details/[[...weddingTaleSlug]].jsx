import WeddingTalesDetailsContainer from "@src/components/WeddingTales/WeddingTalesDetails/WeddingTalesDetails.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getAllWeddingTales, getWeddingTale } from "@src/services/api/weddingTales.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  if (!params.weddingTaleSlug) {
    return {
      redirect: {
        destination: ROUTES.WEDDING_TALES.INDEX,
        permanent: false,
      },
    };
  }

  // Default props structure
  const props = {
    weddingDetails: null,
    similarTales: [],
    error: null,
  };

  const response = await getWeddingTale({
    slug: params.weddingTaleSlug[0],
  });

  if (!response?.code) {
    props.error = response;
    return { props };
  }
  props.weddingDetails = response?.result || null;

  const similarTalesResponse = await getAllWeddingTales({
    queryParams: {
      limit: 4,
      page: 1,
      excludeSlug: props?.weddingDetails?.slug,
    },
    body: {
      weddingThemes: [props?.weddingDetails?.weddingThemeId],
      weddingCultures: [props?.weddingDetails?.weddingCultureId],
    },
  });

  if (!similarTalesResponse?.code) {
    props.error = similarTalesResponse;
  } else {
    props.similarTales = similarTalesResponse?.result?.data;
  }

  return {
    props,
  };
}

function WeddingTaleDetailsPage(props) {
  return (
    <>
      <Head>
        <title>{`Wedding Tale - ${props?.weddingDetails?.title}`}</title>
      </Head>
      <WeddingTalesDetailsContainer {...props} />
    </>
  );
}

WeddingTaleDetailsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default WeddingTaleDetailsPage;
