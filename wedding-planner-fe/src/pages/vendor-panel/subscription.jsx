import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import Head from "next/head";
import React from "react";
import VenderPricingContainer from "../../components/Vendor/VendorPanel/VenderSubscription/VenderPricingContainer";

function SubscriptionPage() {
  return (
    <>
      <Head>
        <title>Vendor | Subscriptions</title>
      </Head>
      <VenderPricingContainer />
    </>
  );
}

SubscriptionPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default SubscriptionPage;
