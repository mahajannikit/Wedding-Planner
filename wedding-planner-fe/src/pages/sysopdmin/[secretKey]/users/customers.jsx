import Head from "next/head";
import { parseCookies } from "nookies";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllUsers } from "@src/services/api/users.service";
import AdminCustomers from "@src/components/Admin/AdminUsers/AdminCustomers";

export async function getServerSideProps(context) {
  const { req } = context;
  const { token } = parseCookies({ req });
  const response = await getAllUsers({ authToken: token });
  if (response?.code)
    return {
      props: {
        allUsers: response?.result?.data || [],
        totalCount: response?.result?.totalCount || 0,
      },
    };

  return { props: { allUsers: [], error: response } };
}

function CustomerPage({ allUsers, totalCount, error }) {
  return (
    <>
      <Head>
        <title>Admin | Users - Customers</title>
      </Head>
      <AdminCustomers allUsers={allUsers} totalCount={totalCount} error={error} />
    </>
  );
}

CustomerPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default CustomerPage;
