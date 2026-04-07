import { Container, Grid, Pagination, Stack } from "@mui/material";
import { SectionWrapper } from "@src/theme/Global.styles";
import { generateRandomKey } from "@src/utils/generate.utils";
import StyledPara from "@src/components/Global/Mui/StyledPara";
import { useEffect, useMemo, useState } from "react";
import { useGetAllQueries } from "@src/services/api/query.service";
import Loading from "@src/components/Global/Loading/Loading";
import { styles } from "../myEnquiry.styles";
import MyEnquiryCard from "../MyEnquiryCard";

function SupportTabPanel({supportData}) {
  const itemsPerPage = 10;
  const [page, setPage] = useState(1);
  const [pageMount, setPageMount] = useState(true);
  const queryParams = useMemo(
    () => ({
      limit: itemsPerPage,
      queryType: "support",
      page,
    }),
    [itemsPerPage, page]
  );
  const { data: allQueryData, isFetching: allQueryDataLoading } = useGetAllQueries(
    { ...queryParams },
    { ...supportData }
  );
  const handlePagination = (event, value) => {
    if (pageMount) {
      setPageMount(false);
    }
    setPage(value);
  };
  useEffect(() => {
    if (!allQueryDataLoading && page >= 1 && !pageMount) {
      // const halfScreenHeight = (window.innerHeight / 3) * 2;
      window.scrollTo(0, 0);
    }
  }, [page, allQueryDataLoading, pageMount]);
  return (
    <SectionWrapper pt="32px !important">
      <Container>
        <Grid container spacing={3}>
          {(allQueryData?.data || []).map((queryData) => (
            <Grid item xs={12} md={6} lg={4} key={generateRandomKey(queryData)}>
              <MyEnquiryCard query={queryData} />
            </Grid>
          ))}
        </Grid>
        {(allQueryData?.totalCount === 0 || allQueryData?.totalCount === undefined) && (
          <StyledPara variant="h5" textAlign="center">
            Currently, You have not raised any support enquiry.
          </StyledPara>
        )}
        {allQueryData?.totalCount > itemsPerPage && (
          <Stack spacing={2} alignItems="center" mt={3}>
            <Pagination
              count={Math.ceil((allQueryData?.totalCount || 0) / itemsPerPage) || 1}
              page={page}
              onChange={handlePagination}
              css={styles.paginationWrapper}
              color="primary"
              shape="rounded"
              variant="outlined"
            />
          </Stack>
        )}
        <Loading isOpen={allQueryDataLoading} />
      </Container>
    </SectionWrapper>
  );
}

export default SupportTabPanel;
