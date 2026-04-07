import AdminInvites from "@src/components/Admin/AdminInvites/AdminInvites";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAllInvites } from "@src/services/api/invites.service";
import Head from "next/head";

export async function getServerSideProps() {
  const response = await getAllInvites({
    queryParams: {
      limit: 10,
    },
  });
  if (!response?.code) {
    return {
      props: {
        invites: [],
        error: response,
      },
    };
  }
  return {
    props: {
      invites: response?.result?.data || [],
      totalCount: response?.result?.totalCount || [],
      error: null,
    },
  };
}

function InvitesPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Invites</title>
      </Head>
      <AdminInvites {...props} />
    </>
  );
}

InvitesPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default InvitesPage;
