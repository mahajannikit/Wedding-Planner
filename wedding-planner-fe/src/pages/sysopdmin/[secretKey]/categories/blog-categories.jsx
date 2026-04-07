import React from "react";
import Head from "next/head";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import { getCommonCategory } from "@src/services/api/categories.service";
import { CATEGORY_TYPE } from "@src/lib/constants/commonCategory.constants";
import AdminCommonCategories from "@src/components/Admin/AdminCategories/AdminCommonCategories";

export async function getServerSideProps() {
  const response = await getCommonCategory({}, CATEGORY_TYPE.BLOG_CATEGORY);
  if (!response?.code) {
    return {
      props: {
        blogCategories: [],
        totalCount: 0,
        error: response,
      },
    };
  }

  return {
    props: {
      blogCategories: response?.result?.data || [],
      totalCount: response?.result?.totalCount || 0,
      error: null,
    },
  };
}
function BlogCategoriesPage({ blogCategories, error, totalCount }) {
  return (
    <>
      <Head>
        <title>Admin | Blog Categories</title>
      </Head>
      <AdminCommonCategories
        categoryType={CATEGORY_TYPE.BLOG_CATEGORY}
        categoriesData={blogCategories}
        error={error}
        totalCount={totalCount}
      />
    </>
  );
}

BlogCategoriesPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default BlogCategoriesPage;
