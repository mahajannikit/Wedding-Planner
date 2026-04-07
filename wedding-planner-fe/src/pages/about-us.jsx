import AboutUsContainer from "@src/components/AboutUs/AboutUs.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";
import React from "react";

function AboutUsPage() {
  return (
    <>
      <Head>About Us</Head>
      <AboutUsContainer />
    </>
  );
}

AboutUsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default AboutUsPage;
