import VendorAuthContainer from "@src/components/Auth/VendorAuth/VendorAuth.container";
import { UserLayoutWithoutAuthContainer } from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";

function VendorAuthPage() {
  return (
    <>
      <Head>
        <title>Vendor Login | Signup</title>
      </Head>
      <VendorAuthContainer />
    </>
  );
}

VendorAuthPage.getLayout = (page) => (
  <UserLayoutWithoutAuthContainer>{page}</UserLayoutWithoutAuthContainer>
);

export default VendorAuthPage;
