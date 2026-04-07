import BlogsContainer from "@src/components/Blogs/BlogsContainer/Blogs.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { getAllBlogs } from "@src/services/api/blogs.service";
import { getCommonCategoryDetail } from "@src/services/api/categories.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  // Default props structure
  const props = {
    latestBlogsData: [],
    latestBlogsCount: 0,
    blogCategoryDetails: null,
    error: null,
  };

  if (params?.blogCategory?.length) {
    const detailResponse = await getCommonCategoryDetail(`/${params.blogCategory[0]}`);

    if (!detailResponse.code) {
      props.error = detailResponse;
      return { props };
    }
    props.blogCategoryDetails = detailResponse?.result || null;
  }

  const response = await getAllBlogs({
    limit: 10,
    page: 1,
    ...(props?.blogCategoryDetails ? { category: props.blogCategoryDetails._id } : {}),
  });

  if (!response?.code) {
    props.error = response;
    props.blogCategoryDetails = null;
    return { props };
  }
  props.latestBlogsCount = response?.result?.totalCount || 0;
  props.latestBlogsData = response?.result?.data || [];

  return {
    props,
  };
}

function BlogsPage(props) {
  return (
    <>
      <Head>
        <title>Blogs</title>
      </Head>
      <BlogsContainer {...props} />
    </>
  );
}

BlogsPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default BlogsPage;
