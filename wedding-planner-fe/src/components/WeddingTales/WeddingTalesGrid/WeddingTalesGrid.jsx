import { Container, Grid, Pagination, Stack } from "@mui/material";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { SectionWrapper } from "@src/theme/Global.styles";
import { useState } from "react";
import Loading from "@src/components/Global/Loading/Loading";
import { useGetAllWeddingTales } from "@src/services/api/weddingTales.service";
import { styles } from "./weddingTalesGrid.styles";
import WeddingTalesGridCard from "./WeddingTalesGridCard";

function WeddingTalesGrid({
  query,
  appliedFilter,
  sortBy,
  latestWeddingTales,
  latestWeddingTalesCount,
}) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);

  const { data: allWeddingTales, isFetching: allWeddingTalesLoading } = useGetAllWeddingTales(
    {
      page,
      limit: itemsPerPage,
      sortOn: sortBy,
      searchTerm: query,
    },
    {
      ...appliedFilter,
    },
    {
      data: latestWeddingTales,
      totalCount: latestWeddingTalesCount,
    }
  );

  //   @Handlers:
  const handlePagination = (event, value) => {
    setPage(value);
  };

  return (
    <SectionWrapper pt="32px !important">
      <Container>
        <Grid container spacing={3}>
          {allWeddingTales.data.map((tale) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={tale._id}>
              <WeddingTalesGridCard {...tale} />
            </Grid>
          ))}
        </Grid>
        {(allWeddingTales?.totalCount === 0 || allWeddingTales?.totalCount === undefined) && (
          <StyledPara variant="h5" textAlign="center">
            Currently, there are no wedding tales available. We&apos;re always working on bringing
            you fresh and insightful content, so please check back soon!
          </StyledPara>
        )}
        {allWeddingTales.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allWeddingTales?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allWeddingTalesLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default WeddingTalesGrid;
