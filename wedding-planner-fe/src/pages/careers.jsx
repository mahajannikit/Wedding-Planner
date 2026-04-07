import CareerPageContainer from "@src/components/CareerPage/CareerPageContainer";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";

function CareerPage() {
  return (
    <>
      <Head>Career page</Head>
      <CareerPageContainer />
    </>
  );
}

CareerPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default CareerPage;


