import InviteDetailsContainer from "@src/components/Invites/InviteDetails/InviteDetails.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getAllInvites } from "@src/services/api/invites.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  if (!params.inviteSlug) {
    return {
      redirect: {
        destination: ROUTES.INVITES.INDEX,
        permanent: false,
      },
    };
  }

  const response = await getAllInvites({
    queryParams: {
      limit: 1,
      inviteSlug: params.inviteSlug,
    },
  });

  if (!response?.code) {
    return {
      props: {
        inviteData: null,
        error: response,
      },
    };
  }

  let similarInvites = [];
  if (response?.result?.data.length) {
    const response2 = await getAllInvites({
      queryParams: {
        limit: 5,
        excludeInviteSlug: params.inviteSlug,
      },
      body: {
        inviteTypes: [response?.result?.data[0]?.inviteType],
        weddingThemeId: [response?.result?.data[0]?.weddingThemeId],
        weddingCultureId: [response?.result?.data[0]?.weddingCultureId],
      },
    });

    if (response2?.code) {
      similarInvites = response2?.result?.data || [];
    }
  }
  // for getting similar invites

  return {
    props: {
      inviteData: (response?.result?.data && response?.result?.data[0]) || null,
      similarInvites,
      error: null,
    },
  };
}

function InviteDetailsPage(props) {
  return (
    <>
      <Head>
        <title>Invites | {props?.inviteData?.title}</title>
      </Head>
      <InviteDetailsContainer {...props} />
    </>
  );
}

InviteDetailsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default InviteDetailsPage;
