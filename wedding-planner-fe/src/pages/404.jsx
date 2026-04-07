import ErrorPageNotFound from "@src/components/Admin/Error/404Error";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";

function Page() {
  return (
    <>
      <Head>
        <title>404</title>
      </Head>
      <ErrorPageNotFound redirectLink="/" />
    </>
  );
}
Page.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default Page;
