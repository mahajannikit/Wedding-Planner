import VendorEnquiries from "@src/components/Vendor/VendorPanel/VendorEnquiries/VendorEnquiries";
import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import { getAllQueries } from "@src/services/api/query.service";
import Head from "next/head";
import { parseCookies } from "nookies";

export async function getServerSideProps(context) {
  const { req } = context;
  const cookies = parseCookies({ req });
  const { token, userId } = cookies;
  const response = await getAllQueries(token, {
    limit: 10,
    vendorId: userId ? JSON.parse(userId) : "",
  });
  if (!response?.code) {
    return {
      props: {
        queries: [],
        totalCount: 0,
        error: response,
      },
    };
  }
  return {
    props: {
      queries: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function EnquiriesPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Enquiries</title>
      </Head>
      <VendorEnquiries {...props} />
    </>
  );
}

EnquiriesPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default EnquiriesPage;
