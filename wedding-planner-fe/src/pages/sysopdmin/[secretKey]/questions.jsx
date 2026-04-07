import Head from "next/head";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import AdminQuestions from "@src/components/Admin/AdminQuestions/AdminQuestions";
import { getAllQuestions } from "@src/services/api/question.service";

export async function getServerSideProps() {
  const response = await getAllQuestions({
    page: 1,
    limit: 10,
  });
  if (!response?.code) {
    return {
      props: {
        questions: [],
        totalCount: 0,
        error: response,
      },
    };
  }

  return {
    props: {
      questions: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function QuestionsPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Questions</title>
      </Head>
      <AdminQuestions {...props} />
    </>
  );
}

QuestionsPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default QuestionsPage;
