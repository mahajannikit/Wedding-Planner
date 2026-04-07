import React from "react";
import Head from "next/head";
import MainLayout from "@src/layouts/AdminMainLayout/AdminMainLayout";
import AdminBlog from "@src/components/Admin/AdminBlog/AdminBlog";
import { getAllBlogs } from "@src/services/api/blogs.service";

export async function getServerSideProps() {
  const response = await getAllBlogs({
    limit: 10,
    page: 1,
  });

  const props = {
    blogs: response?.result?.data || [],
    totalCount: response?.result?.totalCount || 0,
    error: null,
  };

  if (!response?.code) {
    props.error = response;
    return { props };
  }

  return { props };
}

function AdminBlogPage({ blogs, totalCount, error }) {
  return (
    <>
      <Head>
        <title>Admin | Blogs</title>
      </Head>
      <AdminBlog blogs={blogs} totalCount={totalCount} error={error} />
    </>
  );
}
AdminBlogPage.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default AdminBlogPage;
