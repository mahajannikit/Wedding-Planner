import Head from "next/head";
import AdminLogin from "@components/Admin/AdminLogin/AdminLogin";
import withoutAuth from "@src/hocs/withoutAuth";

function Page() {
  return (
    <>
      <Head>
        <title>Login</title>
      </Head>
      <AdminLogin />
    </>
  );
}

export default withoutAuth(Page);
