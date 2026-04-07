import Breadcrumbs from "@src/components/Global/Breadcrumbs/Breadcrumbs";
import { useError } from "@src/hooks/useError";
import AreYouVendor from "@src/components/Vendor/AreYouVendor/AreYouVendor";

import BlogsHeroSection from "../BlogsHeroSection/BlogsHeroSection";
import TopBlogs from "../TopBlogs/TopBlogs";
import LatestBlogsHeadings from "../LatestBlogs/LatestBlogsHeading";
import LatestBlogsGridContainer from "../LatestBlogs/LatestBlogsGrid.container";

function BlogsContainer(props) {
  useError(props?.error);
  return (
    <>
      <BlogsHeroSection />
      <Breadcrumbs />
      <TopBlogs />
      <LatestBlogsHeadings {...props} />
      <LatestBlogsGridContainer {...props} />
      <AreYouVendor />
    </>
  );
}

export default BlogsContainer;
