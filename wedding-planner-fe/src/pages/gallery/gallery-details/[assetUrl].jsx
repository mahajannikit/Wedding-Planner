import GalleryDetailsContainer from "@src/components/Gallery/GalleryDetails/GalleryDetails.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getAssetByUrl, getAssetsByTag } from "@src/services/api/assets.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  // Default props structure
  const props = {
    assetDetails: null,
    error: null,
  };

  if (!params.assetUrl) {
    return {
      redirect: {
        destination: ROUTES.GALLERY.INDEX,
        permanent: false,
      },
    };
  }

  const response = await getAssetByUrl({
    url: params?.assetUrl || "",
  });

  if (!response.code) {
    props.error = response;
    return { props };
  }

  props.assetDetails = response?.result || null;

  const assetsResponse = await getAssetsByTag(
    {
      limit: 20,
      page: 1,
    },
    {
      assetType: "image",
      ...(response?.result?.tags?.length ? { tags: response?.result?.tags } : {}),
    }
  );

  if (!assetsResponse.code) {
    props.error = assetsResponse;
  } else {
    props.similarAssets = assetsResponse?.result?.data || [];
    props.similarAssetsTotalCount = assetsResponse?.result?.totalCount || 0;
  }

  return { props };
}

function GalleryDetailPage(props) {
  return (
    <>
      <Head>
        <title>Gallery</title>
      </Head>
      <GalleryDetailsContainer {...props} />
    </>
  );
}

GalleryDetailPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default GalleryDetailPage;
