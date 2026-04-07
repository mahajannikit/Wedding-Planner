import AdminCities from "@src/components/Admin/AdminLocations/AdminCities";
import AdminMainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getCitiesAPI, getStatesAPI } from "@src/services/api/location.service";
import Head from "next/head";
import React from "react";

export async function getServerSideProps() {
  const responses = await Promise.all([
    getStatesAPI(),
    getCitiesAPI({
      limit: 10,
      page: 1,
    }),
  ]);

  const hasError = responses.some((response) => response.code === false);

  if (hasError) {
    const errorResponse = responses.find((response) => response.code === false);
    return {
      props: {
        states: [],
        cities: [],
        error: errorResponse,
      },
    };
  }

  return {
    props: {
      states: responses[0]?.result?.data || [],
      cities: responses[1]?.result?.data || [],
      totalCount: responses[1]?.result?.totalCount || 0,
      error: null,
    },
  };
}

function CitiesPage(props) {
  return (
    <>
      <Head>
        <title>Admin | Cities</title>
      </Head>
      <AdminCities {...props} />
    </>
  );
}

CitiesPage.getLayout = (page) => <AdminMainLayout>{page}</AdminMainLayout>;

export default CitiesPage;
