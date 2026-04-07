import VendorWeddingPlans from "@src/components/Vendor/VendorPanel/VendorWeddingPlans/VendorWeddingPlans";
import VendorMainLayout from "@src/layouts/VendorMainLayout/VendorMainLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getVendorWeddingPlans } from "@src/services/api/weddingPlans.service";
import Head from "next/head";
import { parseCookies } from "nookies";

export async function getServerSideProps(context) {
  const { req } = context;
  const cookies = parseCookies({ req });
  const { token } = cookies;

  if (!token) {
    return {
      redirect: {
        destination: ROUTES.VENDOR.LOGIN,
        permanent: false,
      },
    };
  }

  const response = await getVendorWeddingPlans(token);

  return {
    props: {
      plans: response?.code ? response.result || [] : [],
      error: response?.code ? null : response,
    },
  };
}

function VendorWeddingPlansPage(props) {
  return (
    <>
      <Head>
        <title>Vendor | Wedding plans</title>
      </Head>
      <VendorWeddingPlans {...props} />
    </>
  );
}

VendorWeddingPlansPage.getLayout = (page) => <VendorMainLayout>{page}</VendorMainLayout>;

export default VendorWeddingPlansPage;
