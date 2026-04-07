import BlogDetailsContainer from "@src/components/Blogs/BlogDetails/BlogDetailsContainer/BlogDetails.container";
import UserLayoutContainer from "@src/layouts/UserLayout/UserLayout";
import { ROUTES } from "@src/lib/constants/routes";
import { getAllBlogs, getBlog } from "@src/services/api/blogs.service";
import Head from "next/head";

export async function getServerSideProps(context) {
  const { params } = context;

  if (!params.blogSlug) {
    return {
      redirect: {
        destination: ROUTES.BLOG.INDEX,
        permanent: false,
      },
    };
  }

  // Default props structure
  const props = {
    blogDetails: null,
    similarBlogs: [],
    error: null,
  };

  const response = await getBlog({
    slug: params.blogSlug[0],
  });

  if (!response?.code) {
    props.error = response;
    return { props };
  }
  props.blogDetails = response?.result || null;

  const similarBlogResponse = await getAllBlogs({
    limit: 4,
    page: 1,
    category: props?.blogDetails?.category,
    excludeBlogSlug: props?.blogDetails?.slug,
  });

  if (!similarBlogResponse?.code) {
    props.error = similarBlogResponse;
  } else {
    props.similarBlogs = similarBlogResponse?.result?.data;
  }

  return {
    props,
  };
}

function BlogDetailPage(props) {
  return (
    <>
      <Head>
        <title>{`Blog - ${props?.blogDetails?.title}`}</title>
      </Head>
      <BlogDetailsContainer {...props} />
    </>
  );
}

BlogDetailPage.getLayout = (page) => <UserLayoutContainer>{page}</UserLayoutContainer>;

export default BlogDetailPage;
