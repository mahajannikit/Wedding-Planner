import UserProfileContainer from "@src/components/UserProfile/UserProfile.container";
import UserLayoutWithAuth from "@src/layouts/UserLayout/UserLayoutwithAuth";
import Head from "next/head";

function ProfilePage() {
  return (
    <>
      <Head>
        <title>My Profile</title>
      </Head>
      <UserProfileContainer />
    </>
  );
}

ProfilePage.getLayout = (page) => <UserLayoutWithAuth>{page}</UserLayoutWithAuth>;

export default ProfilePage;
