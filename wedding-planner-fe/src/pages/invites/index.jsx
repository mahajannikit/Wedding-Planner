import InvitesContainer from "@src/components/Invites/InvitesContainer/Invites.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { INVITES_TYPE } from "@src/lib/constants/invites.constants";
import { getAllInvites } from "@src/services/api/invites.service";
import Head from "next/head";
import React from "react";

export async function getServerSideProps() {
  const responses = await Promise.all([
    getAllInvites({
      queryParams: {
        limit: 10,
      },
      body: {
        inviteTypes: [INVITES_TYPE.WEDDING_CARD],
      },
    }),
    getAllInvites({
      queryParams: {
        limit: 10,
      },
      body: {
        inviteTypes: [INVITES_TYPE.SAVE_THE_DATE],
      },
    }),
    getAllInvites({
      queryParams: {
        limit: 10,
      },
      body: {
        inviteTypes: [INVITES_TYPE.VIDEO_CARD],
      },
    }),
  ]);

  const hasError = responses.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    return {
      props: {
        [INVITES_TYPE.WEDDING_CARD]: [],
        [`${INVITES_TYPE.WEDDING_CARD}TotalCount`]: 0,
        [INVITES_TYPE.SAVE_THE_DATE]: [],
        [`${INVITES_TYPE.SAVE_THE_DATE}TotalCount`]: 0,
        [INVITES_TYPE.VIDEO_CARD]: [],
        [`${INVITES_TYPE.VIDEO_CARD}TotalCount`]: 0,
        error: errorResponse,
      },
    };
  }

  const [weddingCard, saveTheDate, videoCard] = responses.map((response) => response.result);

  return {
    props: {
      [INVITES_TYPE.WEDDING_CARD]: weddingCard?.data || [],
      [`${INVITES_TYPE.WEDDING_CARD}TotalCount`]: weddingCard?.totalCount || 0,
      [INVITES_TYPE.SAVE_THE_DATE]: saveTheDate?.data || [],
      [`${INVITES_TYPE.SAVE_THE_DATE}TotalCount`]: saveTheDate?.totalCount || 0,
      [INVITES_TYPE.VIDEO_CARD]: videoCard?.data || [],
      [`${INVITES_TYPE.VIDEO_CARD}TotalCount`]: videoCard?.totalCount || 0,
      error: null,
    },
  };
}

function InvitesPage(props) {
  return (
    <>
      <Head>
        <title>Invites</title>
      </Head>
      <InvitesContainer {...props} />
    </>
  );
}

InvitesPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default InvitesPage;
