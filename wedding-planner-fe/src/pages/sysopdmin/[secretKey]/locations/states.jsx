import AdminStates from "@src/components/Admin/AdminLocations/AdminStates";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getStatesAPI } from "@src/services/api/location.service";
import Head from "next/head";
import React from "react";

export async function getServerSideProps() {
  const response = await getStatesAPI({
    limit: 10,
    page: 1,
  });

  if (!response?.code) {
    return {
      props: {
        states: [],
        totalCount: 0,
        error: response,
      },
    };
  }
  return {
    props: {
      states: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function StatesPage(props) {
  return (
    <>
      <Head>
        <title>Admin | States</title>
      </Head>
      <AdminStates {...props} />
    </>
  );
}

StatesPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default StatesPage;
