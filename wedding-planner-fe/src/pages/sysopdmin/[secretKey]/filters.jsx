import Head from "next/head";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import AdminFilterPage from "@src/components/Admin/AdminFilters/AdminFilters";
import { getAllFilters } from "@src/services/api/filter.service";
import { getAllQuestions } from "@src/services/api/question.service";

export async function getServerSideProps() {
  const responses = await Promise.all([
    getAllFilters({
      limit: 10,
      page: 1,
    }),
    getAllQuestions({
      limit: 10,
      page: 1,
    }),
  ]);

  const props = {
    filters: [],
    questions: {},
    totalCount: 0,
    error: null,
  };

  const hasError = responses.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    props.error = errorResponse;
    return { props };
  }

  props.filters = responses[0]?.result?.data || [];
  props.totalCount = responses[0]?.result?.totalCount || 0;
  props.questions = responses[1]?.result;

  return { props };
}

function FiltersPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Filters</title>
      </Head>
      <AdminFilterPage {...props} />
    </>
  );
}

FiltersPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default FiltersPage;
