import MyEnquiryContainer from "@src/components/MyEnquiry/MyEnquiry.container";
import UserLayoutWithAuth from "@src/layouts/UserLayout/UserLayoutwithAuth";
import { getAllQueries } from "@src/services/api/query.service";
import Head from "next/head";
import { parseCookies } from "nookies";

export async function getServerSideProps(context) {
  const props = {
    budgetWeddingQueries: [],
    callChatQueries: [],
    bookingQueries: [],
    supportQueries: [],
    error: null,
  };
  const { req } = context;
  const cookies = parseCookies({ req });
  const { token, userId } = cookies;

  const responses = await Promise.all([
    getAllQueries(token, {
      limit: 10,
      userId: JSON.parse(userId),
      queryType: "budgetWedding",
    }),
    getAllQueries(token, {
      limit: 10,
      userId: JSON.parse(userId),
      queryType: "call/chat",
    }),
    getAllQueries(token, {
      limit: 10,
      userId: JSON.parse(userId),
      queryType: "booking",
    }),
    getAllQueries(token, {
      limit: 10,
      userId: JSON.parse(userId),
      queryType: "support",
    }),
  ]);
  const hasError = responses?.some((response) => response.code === false);
  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    props.error = errorResponse;
    return {
      props,
    };
  }
  if (responses[0]?.code) {
    props.budgetWeddingQueries = responses[0]?.result;
  }
  if (responses[1]?.code) {
    props.callChatQueries = responses[1]?.result;
  }
  if (responses[2]?.code) {
    props.bookingQueries = responses[2]?.result;
  }
  if (responses[3]?.code) {
    props.supportQueries = responses[3]?.result;
  }
  return { props };
}

function EnquiryPage(props) {
  return (
    <>
      <Head>
        <title>My Enquiries</title>
      </Head>
      <MyEnquiryContainer {...props} />
    </>
  );
}

EnquiryPage.getLayout = (page) => <UserLayoutWithAuth>{page}</UserLayoutWithAuth>;

export default EnquiryPage;
