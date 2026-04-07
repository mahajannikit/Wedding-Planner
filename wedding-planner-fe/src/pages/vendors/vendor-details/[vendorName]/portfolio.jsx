import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import VendorPortfolioFullView from "@src/components/Vendor/VendorDetails/VendorPortfolioFullView/VendorPortfolioFullView";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { PORTFOLIO_TYPE } from "@src/lib/constants/portofio.constants";
import { getAllVendorPortfolioAssets } from "@src/services/api/assets.service";
import { getVendorId } from "@src/services/api/users.service";
import Head from "next/head";
import React from "react";

export const getServerSideProps = async (context) => {
  const { params, query } = context;
  const { vendorName } = params;
  const { type } = query;

  const props = {
    vendorId: null,
    vendorsAssets: [],
    totalCount: 0,
    type,
    name: "",
    error: null,
  };

  const response = await getVendorId(vendorName);

  if (!response.code) {
    props.error = response;
    return { props };
  }
  props.name = response?.result?.businessName || "";
  props.vendorId = response?.result?._id || "";

  const assetsResponse = await getAllVendorPortfolioAssets({
    sourceId: response?.result?._id,
    ...(type === PORTFOLIO_TYPE.PHOTOS ? { assetType: "image" } : {}),
    ...(type === PORTFOLIO_TYPE.VIDEOS ? { assetType: "video" } : {}),
    ...(type === PORTFOLIO_TYPE.ALBUM ? { byAlbum: true } : {}),
    limit: 10,
    page: 1,
  });

  if (!assetsResponse?.code) {
    props.error = response;
    return { props };
  }

  props.vendorsAssets = assetsResponse?.result?.data;
  props.totalCount = assetsResponse?.result?.totalCount;

  return { props };
};

function VendorPortfolioPage(props) {
  return (
    <>
      <Head>
        <title>{`Vendor | ${props?.name} Portfolio`}</title>
      </Head>
      <VendorPortfolioFullView {...props} />
      <AreYouVendor />
    </>
  );
}

VendorPortfolioPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default VendorPortfolioPage;
