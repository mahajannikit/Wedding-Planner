import AdminHome from "@src/components/Admin/AdminHome/AdminHome";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getAdminDashboardData, getAdminPieChartData } from "@src/services/api/dashboard.service";
import { wrapper } from "@src/store";
import Head from "next/head";
import { parseCookies } from "nookies";

export const getServerSideProps = wrapper.getServerSideProps(() => async ({ req }) => {
  const cookies = parseCookies({ req });
  const { token } = cookies;

  const props = {
    error: null,
    dashboardData: null,
    dashboardPieGraphData: null,
  };

  if (token) {
    const responses = await Promise.all([
      getAdminDashboardData(token),
      getAdminPieChartData(token),
      // getVendorDasboardGraph({token, filter:"week"}),
    ]);

    const hasError = responses?.some((response) => response.code === false);

    if (hasError) {
      const errorResponse = responses.find((response) => response.code === false);
      props.error = errorResponse;
      return {
        props,
      };
    }

    if (responses[0].code) {
      props.dashboardData = responses[0]?.result ?? [];
    }
    if (responses[1].code) {
      props.dashboardPieGraphData = responses[1]?.result ?? [];
    }

    return { props };
  }

  return {
    props: {
      error: JSON.stringify(new Error("UserData not found")),
    },
  };
});
function Home(props) {
  return (
    <>
      <Head>
        <title>Overview</title>
      </Head>
      <AdminHome {...props} />
    </>
  );
}

Home.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default Home;
