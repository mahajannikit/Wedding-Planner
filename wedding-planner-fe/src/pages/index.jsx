import Head from "next/head";
import React, { useEffect } from "react";
import HomeContainer from "@src/components/Home/HomeContainer/Home.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";

function Home() {
  useEffect(() => {
    const data = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });

    data.then(async (res) => {
      const result = await res;
      return result;
    });
  }, []);
  return (
    <>
      <Head>
        <title>Home</title>
      </Head>
      <HomeContainer />
    </>
  );
}

Home.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default Home;
