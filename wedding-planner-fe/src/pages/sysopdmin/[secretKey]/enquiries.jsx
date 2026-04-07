import AdminEnquiryPage from "@src/components/Admin/AdminEnquiry/AdminEnquiry";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllQueries } from "@src/services/api/query.service";
import Head from "next/head";
import { parseCookies } from "nookies";

export async function getServerSideProps({ req }) {
  const { token } = parseCookies({ req });
  const response = await getAllQueries(token, {
    limit: 10,
    page: 1,
  });
  if (!response.code) {
    return {
      props: {
        enquiries: [],
        totalCount: 0,
        error: response,
      },
    };
  }
  return {
    props: {
      enquiries: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function EnquiryPage(props) {
  return (
    <>
      <Head>Admin | Enquiries</Head>
      <AdminEnquiryPage {...props} />
    </>
  );
}

EnquiryPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;
export default EnquiryPage;
