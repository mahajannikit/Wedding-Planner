import ResetPassword from "@src/components/Auth/Common/ResetPassword";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";

function ResetPasswordPage() {
  return (
    <>
      <Head>
        <title>Reset Password</title>
      </Head>
      <ResetPassword />
    </>
  );
}

ResetPasswordPage.getLayout = (page) => (
  <UserLayoutContainer hideFooter>{page}</UserLayoutContainer>
);

export default ResetPasswordPage;
