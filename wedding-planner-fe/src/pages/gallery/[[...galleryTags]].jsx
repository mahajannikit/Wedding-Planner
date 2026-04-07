import GalleryContainer from "@src/components/Gallery/GalleryContainer/Gallery.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAssetsByTag } from "@src/services/api/assets.service";
import { getAllTagsUngrouped, getTagDetails } from "@src/services/api/tags.services";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  // Fetch all tags ungrouped
  const response = await getAllTagsUngrouped({
    limit: 12,
    sortOn: "views",
    sort: -1,
  });

  // Default props structure
  const props = {
    tags: response?.result?.data || [],
    totalCount: response?.result?.totalCount || 0,
    assets: [],
    assetsTotalCount: 0,
    tagDetails: null,
    error: null,
  };

  // Handle failure in initial API call
  if (!response?.code) {
    props.error = response;
    return { props };
  }

  // Fetch additional details if parameters are provided
  if (params?.galleryTags?.length) {
    const mainTag = params.galleryTags[0];
    const subTag = params.galleryTags[1];

    const detailResponse = await getTagDetails({
      tagSlug: `/${mainTag}`,
      ...(subTag && { subTagSlug: `/${mainTag}/${subTag}` }),
    });

    if (!detailResponse?.code) {
      props.error = detailResponse;
      props.tagDetails = null;
    } else {
      props.tagDetails = detailResponse?.result?.tagDetails || null;
    }
  }

  const assetsResponse = await getAssetsByTag(
    {
      limit: 20,
      page: 1,
    },
    {
      assetType: "image",
      ...(props?.tagDetails ? { tags: [props?.tagDetails?._id] } : {}),
    }
  );

  if (!assetsResponse.code) {
    props.error = assetsResponse;
  } else {
    props.assets = assetsResponse?.result?.data || [];
    props.assetsTotalCount = assetsResponse?.result?.totalCount || 0;
  }

  return { props };
}

function GalleryPage(props) {
  return (
    <>
      <Head>
        <title>Gallery</title>
      </Head>
      <GalleryContainer {...props} />
    </>
  );
}

GalleryPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default GalleryPage;
