import AdminCommonCategories from "@src/components/Admin/AdminCategories/AdminCommonCategories";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { CATEGORY_TYPE } from "@src/lib/constants/commonCategory.constants";
import { getCommonCategory } from "@src/services/api/categories.service";
import Head from "next/head";
import React from "react";

export async function getServerSideProps() {
  const response = await getCommonCategory({}, CATEGORY_TYPE.WEDDING_THEME);
  if (!response?.code) {
    return {
      props: {
        weddingThemes: [],
        totalCount: 0,
        error: response,
      },
    };
  }
  return {
    props: {
      weddingThemes: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}

function WeddingThemePage({ weddingThemes, error, totalCount }) {
  return (
    <>
      <Head>
        <title>Admin | Wedding Theme</title>
      </Head>
      <AdminCommonCategories
        categoryType={CATEGORY_TYPE.WEDDING_THEME}
        categoriesData={weddingThemes}
        error={error}
        totalCount={totalCount}
      />
    </>
  );
}

WeddingThemePage.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default WeddingThemePage;
