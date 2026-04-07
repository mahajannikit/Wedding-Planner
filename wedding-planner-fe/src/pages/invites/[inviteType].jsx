/* eslint-disable react/destructuring-assignment */
import InvitesListByTypeContainer from "@src/components/Invites/InvitesListingByType/InvitesListingByTypeContainer/InvitesListByType.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getAllInvites } from "@src/services/api/invites.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  if (!params.inviteType) {
    return {
      redirect: {
        destination: ROUTES.INVITES.INDEX,
        permanent: false,
      },
    };
  }

  if (params.inviteType === "invite-details") {
    return {
      redirect: {
        destination: ROUTES.INVITES.INDEX,
        permanent: false,
      },
    };
  }

  const response = await getAllInvites({
    queryParams: {
      limit: 10,
    },
    body: {
      inviteTypes: [params.inviteType],
    },
  });

  if (!response?.code) {
    return {
      props: {
        invites: [],
        totalCount: 0,
        inviteType: params.inviteType,
        error: response,
      },
    };
  }

  return {
    props: {
      invites: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      inviteType: params.inviteType,
      error: null,
    },
  };
}

function InvitesByTypePage(props) {
  return (
    <>
      <Head>
        <title>Invites | {props.inviteType}</title>
      </Head>
      <InvitesListByTypeContainer {...props} />
    </>
  );
}

InvitesByTypePage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default InvitesByTypePage;
