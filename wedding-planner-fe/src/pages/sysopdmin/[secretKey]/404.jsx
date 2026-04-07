import ErrorPageNotFound from "@src/components/Admin/Error/404Error";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import Head from "next/head";

function Page() {
  return (
    <>
      <Head>
        <title>Admin | 404</title>
      </Head>
      <ErrorPageNotFound />
    </>
  );
}

Page.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default Page;
