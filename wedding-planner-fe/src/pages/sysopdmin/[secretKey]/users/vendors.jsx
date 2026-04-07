import AdminVendors from "@src/components/Admin/AdminUsers/AdminVendors";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllVendors } from "@src/services/api/users.service";
import Head from "next/head";

export async function getServerSideProps() {
  const response = await getAllVendors({
    queryParams: {
      page: 1,
      limit: 10,
    },
  });
  if (response?.code)
    return {
      props: {
        allVendors: response?.result?.data || [],
        totalCount: response?.result?.totalCount || 0,
      },
    };

  return { props: { allVendors: [], error: response } };
}

function VendorsPage({ allVendors, totalCount, error }) {
  return (
    <>
      <Head>
        <title>Admin | Users - Vendors</title>
      </Head>
      <AdminVendors allVendors={allVendors} error={error} totalCount={totalCount} />
    </>
  );
}

VendorsPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default VendorsPage;
