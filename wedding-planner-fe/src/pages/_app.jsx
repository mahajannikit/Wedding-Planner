// pages/_app.tsx

import React, { useEffect, useState } from "react";
import App from "next/app";
import { wrapper } from "@src/store";
import AppProviders from "@src/components/Global/Providers/AppProviders";
import Head from "next/head";
import { getSiteGlobalAPI } from "@src/services/api/siteGlobal.service";
import { loadSiteGlobal } from "@src/store/slices/siteGlobals";
import "../styles/baseline.css";
import { useNProgress } from "@src/hooks/use-nprogress";
import Loading from "@src/components/Global/Loading/Loading";
import { initializeRazorpay } from "@src/services/razorpayConfig";
import { useBodyOverflowControl } from "@src/hooks/useBodyOverflowController";
import useDisableRightClick from "@src/hooks/useDisableRightClick";

const getInitialProps = async (context) => {
  const response = await getSiteGlobalAPI();
  if (response?.code) {
    context.store.dispatch(loadSiteGlobal(response.result));
  }
  const initialProps = await App.getInitialProps(context);

  return {
    pageProps: {
      error: !response.code ? response : null,
      siteGlobals: response.result,
      ...initialProps.pageProps,
    },
  };
};

function MyApp({ Component, pageProps }) {
  useNProgress();
  const [loading, setLoading] = useState(true);

  useBodyOverflowControl();
  useDisableRightClick();
  useEffect(() => {
    setLoading(false);
    // eslint-disable-next-line no-return-await
    (async () => await initializeRazorpay())();
  }, []);

  const getLayout = Component.getLayout ?? ((page) => page);
  return (
    <>
      <Head>
        <title>Wedding Planner</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <link rel="canonical" href="https://7vowswed.com/" />
      </Head>
      <AppProviders>
        {loading ? <Loading isOpen={loading} /> : getLayout(<Component {...pageProps} />)}
      </AppProviders>
      <noscript>
        <iframe
          title="ga-noScript"
          src="https://www.googletagmanager.com/ns.html?id=GTM-N9ZZX3XH"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}

MyApp.getInitialProps = wrapper.getInitialAppProps(
  (store) => async (context) => getInitialProps({ ...context, store })
);

export default wrapper.withRedux(MyApp);
