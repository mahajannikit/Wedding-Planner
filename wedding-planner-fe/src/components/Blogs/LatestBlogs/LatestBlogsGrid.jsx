import { Container, Grid, Pagination, Stack } from "@mui/material";
import BlogCard from "@src/components/Global/Card/BlogCard/BlogCard";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { useGetAllBlogs } from "@src/services/api/blogs.service";
import { SectionWrapper } from "@src/theme/Global.styles";
import React, { useState } from "react";
import Loading from "@src/components/Global/Loading/Loading";
import { selectTrendingBlogs } from "@src/store/slices/siteGlobals";
import { useSelector } from "react-redux";
import { styles } from "./latestBlogs.styles";

function LatestBlogsGrid({
  latestBlogsData = [],
  latestBlogsCount = 0,
  blogCategoryDetails = null,
  query,
  sortBy,
}) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const trendingBlogs = useSelector(selectTrendingBlogs);
  const trendingBlogsIds = trendingBlogs.map((blog) => blog._id) || [];

  const filteredTopBlogsFromAllBlogs = latestBlogsData.filter(
    (blog) => !trendingBlogsIds.includes(blog._id)
  );

  const { data: allBlogsData, isFetching: allBlogsLoading } = useGetAllBlogs(
    {
      page,
      limit: itemsPerPage,
      searchTerm: query,
      sortOn: sortBy,
      ...(blogCategoryDetails ? { category: blogCategoryDetails._id } : {}),
    },
    {
      data: filteredTopBlogsFromAllBlogs,
      totalCount: latestBlogsCount,
    }
  );

  //   @Handlers:
  const handlePagination = (event, value) => {
    setPage(value);
  };

  return (
    <SectionWrapper>
      <Container>
        <Grid container spacing={3}>
          {allBlogsData.data.map((blog) => (
            <Grid item xs={12} sm={6} md={4} key={blog._id}>
              <BlogCard {...blog} />
            </Grid>
          ))}
        </Grid>
        {allBlogsData.totalCount === 0 && (
          <StyledPara variant="h5" textAlign="center">
            Currently, there are no blogs available. We&apos;re always working on bringing you fresh
            and insightful content, so please check back soon!
          </StyledPara>
        )}
        {allBlogsData.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allBlogsData?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allBlogsLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default React.memo(LatestBlogsGrid);
