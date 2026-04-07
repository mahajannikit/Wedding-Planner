import React from "react";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import VendorDetailsContainer from "@src/components/Vendor/VendorDetails/VendorDetails.container";
import Head from "next/head";
import { getAllReviews } from "@src/services/api/reviews.services";
import { getAllVendors } from "@src/services/api/users.service";

// Helper to fetch data based on vendor name
async function fetchData(vendorName) {
  const data = await Promise.all([
    getAllVendors({
      queryParams: {
        limit: 1,
        page: 1,
      },
      body: {
        activeStatus: "active",
        isSubscriptionActive: true,
        vendorSlug: vendorName,
      },
    }),
    getAllReviews({
      vendorSlug: vendorName,
      limit: 10,
    }),
  ]);
  return data;
}

// Helper to get similar vendors
async function getSimilarVendors(vendorName, category) {
  const data = await getAllVendors({
    queryParams: {
      limit: 5,
      page: 1,
    },
    body: {
      activeStatus: "active",
      isSubscriptionActive: true,
      categories: [category],
      excludeVendorSlug: vendorName,
    },
  });

  return data;
}

// Generate props based on responses
function generateProps(vendorName, vendorData, reviews, similarVendors = [], error = null) {
  return {
    props: {
      vendorSlug: vendorName,
      vendorData,
      reviews: reviews?.result?.data || [],
      totalCount: reviews?.result?.totalCount || 0,
      averageRating: reviews?.result?.averageRating || [],
      reviewDistribution: reviews?.result?.reviewDistribution || [],
      similarVendors,
      error,
    },
  };
}

export const getServerSideProps = async (context) => {
  const { params } = context;
  const { vendorName } = params;

  if (!vendorName) {
    return generateProps("", null, [], [], new Error("Vendor not found"));
  }

  const responses = await fetchData(vendorName);
  const hasError = responses.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    return generateProps(vendorName, null, [], [], errorResponse);
  }

  const vendorData = responses[0]?.result?.data[0] || null;
  const reviews = responses[1];

  if (vendorData && vendorData.category) {
    const similarVendorsResponse = await getSimilarVendors(vendorName, vendorData.category);
    const similarVendors = similarVendorsResponse?.result?.data || [];
    return generateProps(vendorName, vendorData, reviews, similarVendors);
  }

  return generateProps(vendorName, vendorData, reviews);
};

function VendorDetailsPage(props) {
  return (
    <>
      <Head>
        <title>{`Vendor-${props?.vendorData?.businessName}` || "Vendor"}</title>
      </Head>
      <VendorDetailsContainer {...props} />
    </>
  );
}

VendorDetailsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default VendorDetailsPage;
