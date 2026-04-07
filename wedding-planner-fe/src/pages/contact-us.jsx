import ContactUsContainer from "@src/components/ContactUs/ContactUsContainer";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import Head from "next/head";

function ContactUsPage() {
  return (
    <>
      <Head>Contact Us</Head>
      <ContactUsContainer />
    </>
  );
}

ContactUsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default ContactUsPage;
