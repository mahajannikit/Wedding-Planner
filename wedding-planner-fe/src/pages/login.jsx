import UserAuth from "@src/components/Auth/UserAuth/UserAuth.container";
import { UserLayoutWithoutAuthContainer } from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";
import React from "react";

function AuthPage() {
  return (
    <>
      <Head>
        <title>Login | Sign Up</title>
      </Head>
      <UserAuth />
    </>
  );
}

AuthPage.getLayout = (page) => (
  <UserLayoutWithoutAuthContainer>{page}</UserLayoutWithoutAuthContainer>
);

export default AuthPage;
