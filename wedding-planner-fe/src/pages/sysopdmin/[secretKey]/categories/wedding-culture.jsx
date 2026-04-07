import AdminCommonCategories from "@src/components/Admin/AdminCategories/AdminCommonCategories";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { CATEGORY_TYPE } from "@src/lib/constants/commonCategory.constants";
import { getCommonCategory } from "@src/services/api/categories.service";
import Head from "next/head";
import React from "react";

export async function getServerSideProps() {
  const response = await getCommonCategory({}, CATEGORY_TYPE.WEDDING_CULTURE);
  if (!response?.code) {
    return {
      props: {
        weddingCulture: [],
        totalCount: 0,
        error: response,
      },
    };
  }

  return {
    props: {
      weddingCulture: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function WeddingCulturePage({ weddingCulture, totalCount, error }) {
  return (
    <>
      <Head>
        <title>Admin | Wedding Culture</title>
      </Head>
      <AdminCommonCategories
        categoryType={CATEGORY_TYPE.WEDDING_CULTURE}
        categoriesData={weddingCulture}
        error={error}
        totalCount={totalCount}
      />
    </>
  );
}

WeddingCulturePage.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default WeddingCulturePage;
