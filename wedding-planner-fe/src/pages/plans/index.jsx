import WeddingPlansPage from "@src/components/WeddingPlans/WeddingPlansPage";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getPublicWeddingPlans } from "@src/services/api/weddingPlans.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { category, location } = context.query;
  const response = await getPublicWeddingPlans({
    ...(category ? { category } : {}),
    ...(location ? { location } : {}),
  });

  return {
    props: {
      plans: response?.code ? response.result || [] : [],
      error: response?.code ? null : response,
    },
  };
}

function PlansPage(props) {
  return (
    <>
      <Head>
        <title>Wedding plans &amp; packages</title>
      </Head>
      <WeddingPlansPage {...props} />
    </>
  );
}

PlansPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default PlansPage;
