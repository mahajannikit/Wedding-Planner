import AdminTags from "@src/components/Admin/AdminTags/AdminTags";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllTags } from "@src/services/api/tags.services";
import Head from "next/head";

export async function getServerSideProps() {
  const response = await getAllTags();
  if (!response?.code) {
    return {
      props: {
        tags: [],
        totalCount: 0,
        error: response,
      },
    };
  }

  return {
    props: {
      tags: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function TagsPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Tags</title>
      </Head>
      <AdminTags {...props} />
    </>
  );
}

TagsPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default TagsPage;
