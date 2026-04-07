import Head from "next/head";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import AdminVendorCategories from "@src/components/Admin/AdminCategories/AdminVendorCategories";
import { getVendorCategories } from "@src/services/api/categories.service";

export async function getServerSideProps() {
  const response = await getVendorCategories({
    limit: 10,
    page: 1,
  });

  if (!response?.code) {
    return {
      props: {
        vendorCategories: [],
        totalCount: 0,
        error: response,
      },
    };
  }

  return {
    props: {
      vendorCategories: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function VendorCategoriesPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Vendor Categories</title>
      </Head>
      <AdminVendorCategories {...props} />
    </>
  );
}

VendorCategoriesPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default VendorCategoriesPage;
