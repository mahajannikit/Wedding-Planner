import AdminWeddingTales from "@src/components/Admin/AdminWeddingTales/AdminWeddingTales";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllVendors } from "@src/services/api/users.service";
import { getAllWeddingTales } from "@src/services/api/weddingTales.service";
import Head from "next/head";

export async function getServerSideProps() {
  const responses = await Promise.all([
    getAllWeddingTales({
      queryParams: { limit: 10, page: 1 },
    }),
    getAllVendors({
      queryParams: {
        limit: 10,
        page: 1,
      },
      body: {
        activeStatus: "active",
        isSubscriptionActive: true,
      },
    }),
  ]);

  const props = {
    weddingTales: [],
    totalCount: 0,
    vendorsData: {},
    error: null,
  };

  const hasError = responses.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    props.error = errorResponse;
    return { props };
  }

  props.weddingTales = responses[0]?.result?.data || [];
  props.totalCount = responses[0]?.result?.totalCount || 0;
  props.vendorsData = responses[1]?.result;

  return { props };
}

function AdminWeddingTalesPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Wedding Tales</title>
      </Head>
      <AdminWeddingTales {...props} />
    </>
  );
}
AdminWeddingTalesPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default AdminWeddingTalesPage;
