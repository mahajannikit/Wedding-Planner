import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import { useError } from "@src/hooks/useError";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";
import BlogDetailsMain from "../BlogDetailsMain/BlogDetailsMain";
import SimilarBlogs from "../SimilarBlogs/SimilarBlogs";

function BlogDetailsContainer(props) {
  useError(props?.error);
  return (
    <>
      <Breadcrumbs />
      <BlogDetailsMain {...props} />
      <SimilarBlogs
        similarBlogsData={props?.similarBlogs}
        blogCategoryName={props?.blogDetails?.categoryDetails?.categoryName || "category"}
      />
      <AreYouVendor />
    </>
  );
}

export default BlogDetailsContainer;
