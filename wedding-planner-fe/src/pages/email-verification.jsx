import VerifyEmail from "@src/components/VerifyEmail/VerifyEmail";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";
import React from "react";

function EmailVerificationPage() {
  return (
    <>
      <Head>
        <title>Email-Verification</title>
      </Head>
      <VerifyEmail />
    </>
  );
}
EmailVerificationPage.getLayout = (page) => (
  <UserLayoutContainer hideFooter>{page}</UserLayoutContainer>
);

export default EmailVerificationPage;
